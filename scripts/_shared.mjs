// Shared helpers for the setup scripts in this folder. Plain Node, no build step.
import { existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

/** Reads a .env file into process.env (existing variables win). */
export function loadEnv(file = ".env.local") {
  const full = path.resolve(root, file);
  if (existsSync(full)) {
    for (const line of readFileSync(full, "utf8").split(/\r?\n/)) {
      const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
      if (!match || process.env[match[1]] !== undefined) continue;
      let value = match[2];
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }
      process.env[match[1]] = value;
    }
  }
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    serviceKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
  };
}

/** Service-role client. Bypasses row level security, so only use it in scripts. */
export function supabaseAdmin(url, serviceKey) {
  const require = createRequire(path.join(root, "package.json"));
  const { createClient } = require("@supabase/supabase-js");
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function readJson(name) {
  return JSON.parse(readFileSync(path.join(root, "src", "content", name), "utf8"));
}

export function requireEnv(env) {
  if (!env.url || !env.serviceKey) {
    fail(
      "Missing Supabase keys. Copy .env.example to .env.local and fill in\n" +
        "NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY (Dashboard → Project Settings → API)."
    );
  }
  return env;
}

export function readArg(name) {
  const index = process.argv.indexOf(`--${name}`);
  return index === -1 ? undefined : process.argv[index + 1];
}

export function fail(message) {
  console.error(`\n[divorce-starter] ${message}\n`);
  process.exit(1);
}

export function done(message) {
  console.log(`\n[divorce-starter] ${message}\n`);
}
