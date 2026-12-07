import type { Metadata } from "next";
import { CircleCheck } from "lucide-react";

import { LoginForm } from "@/components/admin/login-form";
import { SetupNotice } from "@/components/admin/setup-notice";
import { Logo } from "@/components/shared/logo";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata: Metadata = {
  title: "Sign in",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <div className="flex min-h-svh items-center justify-center bg-gradient-to-b from-brand-navy-50/70 to-white p-4">
      <div className="w-full max-w-md rounded-2xl border bg-white p-8 shadow-soft">
        <div className="flex justify-center">
          <Logo />
        </div>
        <h1 className="mt-6 text-center font-heading text-2xl font-bold text-foreground">Admin panel</h1>

        {isSupabaseConfigured() ? (
          <>
            <p className="mt-1 text-center text-sm text-muted-foreground">Sign in with your admin email and password.</p>
            <LoginForm />
            <p className="mt-6 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <CircleCheck className="size-3.5 text-brand-lime-600" aria-hidden="true" />
              Connected to Supabase
            </p>
          </>
        ) : (
          <SetupNotice />
        )}
      </div>
    </div>
  );
}
