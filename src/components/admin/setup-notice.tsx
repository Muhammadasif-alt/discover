import Link from "next/link";
import { Database, KeyRound, Upload, UserRound } from "lucide-react";

import { ButtonLink } from "@/components/shared/button-link";

const steps = [
  {
    icon: KeyRound,
    title: "Add your Supabase keys",
    body: (
      <>
        Copy <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">.env.example</code> to{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">.env.local</code> and fill in the project URL, anon
        key and service role key from Supabase → Project Settings → API.
      </>
    ),
  },
  {
    icon: Database,
    title: "Create the tables",
    body: (
      <>
        In Supabase, open <strong>SQL Editor</strong> and run{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">supabase/schema.sql</code>.
      </>
    ),
  },
  {
    icon: Upload,
    title: "Load the starter content",
    body: (
      <>
        Run <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">npm run db:seed</code> (or run{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">supabase/seed.sql</code> in the SQL Editor).
      </>
    ),
  },
  {
    icon: UserRound,
    title: "Create your admin login",
    body: (
      <>
        Run{" "}
        <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">
          npm run admin:create -- --email you@example.com --password YourPassword
        </code>
        , restart the server and sign in here.
      </>
    ),
  },
];

/** Shown on the login page until the Supabase keys are in .env.local. */
export function SetupNotice() {
  return (
    <div className="mt-6">
      <p className="rounded-lg border border-brand-sun-300 bg-brand-sun-50 px-4 py-3 text-sm leading-relaxed text-foreground">
        <strong>Almost there.</strong> The website is running, but it is not connected to Supabase yet, so nobody can sign in
        here. Follow these four steps once:
      </p>

      <ol className="mt-5 grid gap-4">
        {steps.map(({ icon: StepIcon, title, body }, index) => (
          <li key={title} className="flex gap-3">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-navy-50 text-brand-navy-700">
              <StepIcon className="size-4" />
            </span>
            <div className="text-sm">
              <p className="font-semibold text-foreground">
                <span className="mr-1.5 text-muted-foreground">{index + 1}.</span>
                {title}
              </p>
              <p className="mt-0.5 leading-relaxed text-muted-foreground">{body}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-6 text-center">
        <ButtonLink href="/" variant="outline">
          Back to the website
        </ButtonLink>
      </p>
      <p className="mt-4 text-center">
        <Link href="/contact" className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground">
          Problems? Contact the developer
        </Link>
      </p>
    </div>
  );
}
