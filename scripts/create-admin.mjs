// Create the admin user for the admin panel.
//
//   npm run admin:create -- --email you@example.com --password 'YourPassword'
//
// Without --password a strong password is generated and printed once.
// The user is created confirmed (no verification email) and promoted to admin.
import { randomBytes } from "node:crypto";

import { done, fail, loadEnv, readArg, requireEnv, supabaseAdmin } from "./_shared.mjs";

const email = readArg("email");
let password = readArg("password");
let generated = false;

if (!email) {
  fail(
    "Usage: npm run admin:create -- --email you@example.com --password 'YourPassword'\n" +
      "Tip: on Windows, if npm drops the -- arguments, run:\n" +
      "  node scripts/create-admin.mjs --email you@example.com --password YourPassword"
  );
}
if (!password) {
  password = randomBytes(12).toString("base64url");
  generated = true;
}
if (password.length < 8) {
  fail("The password must be at least 8 characters.");
}

const { url, serviceKey } = requireEnv(loadEnv(readArg("env-file")));
const supabase = supabaseAdmin(url, serviceKey);

let user;
let note = "";

const { data: created, error } = await supabase.auth.admin.createUser({
  email,
  password,
  email_confirm: true,
  app_metadata: { role: "admin" },
});

if (!error) {
  user = created.user;
} else if (/already|exists/i.test(error.message)) {
  // The user exists (for example created in the dashboard): promote it instead.
  const { data: list, error: listError } = await supabase.auth.admin.listUsers({
    page: 1,
    perPage: 1000,
  });
  if (listError) fail(listError.message);
  user = list.users.find((item) => item.email?.toLowerCase() === email.toLowerCase());
  if (!user) fail(`Could not find the existing user ${email}.`);
  const { error: updateError } = await supabase.auth.admin.updateUserById(user.id, {
    password,
    app_metadata: { role: "admin" },
  });
  if (updateError) fail(updateError.message);
  note = "The user already existed, so its password was updated.";
} else {
  fail(error.message);
}

// Safety net in case the profile trigger has not been installed yet.
const { error: profileError } = await supabase.from("profiles").upsert({
  id: user.id,
  role: "admin",
});
if (profileError) {
  fail(
    `The user was created but could not be promoted: ${profileError.message}\n` +
      "Run supabase/schema.sql in the SQL Editor, then run: select public.make_admin('" + email + "');"
  );
}

console.log(`
  Admin account ready
  -------------------
  Email     ${email}
  Password  ${generated ? password + "  (generated, save it now)" : "(the one you provided)"}
  Sign in   /admin/login
${note ? `\n  Note: ${note}\n` : ""}
  Keep public sign-ups switched off in Dashboard → Authentication → Sign in / Up.
`);
done("Done.");
