"use client";

import { useActionState, useId, useState, useTransition } from "react";
import { Eye, EyeOff, LoaderCircle, LogIn, TriangleAlert } from "lucide-react";

import { login } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useActionToasts } from "@/components/admin/use-action-toasts";

/** Admin sign-in form. On success `useActionToasts` navigates to /admin. */
export function LoginForm() {
  const [state, formAction, isPending] = useActionState(login, {});
  const [, startTransition] = useTransition();
  useActionToasts(state);

  const emailId = useId();
  const passwordId = useId();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    startTransition(() => {
      formAction({ email, password });
    });
  };

  return (
    <form onSubmit={submit} noValidate className="mt-6 grid gap-4">
      {state.error && (
        <p className="flex items-start gap-2 rounded-lg border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive" role="alert">
          <TriangleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {state.error}
        </p>
      )}

      <Field data-invalid={state.fieldErrors?.email ? true : undefined}>
        <FieldLabel htmlFor={emailId}>Email address</FieldLabel>
        <Input
          id={emailId}
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          disabled={isPending}
          required
        />
        <FieldError errors={[{ message: state.fieldErrors?.email }]} />
      </Field>

      <Field data-invalid={state.fieldErrors?.password ? true : undefined}>
        <FieldLabel htmlFor={passwordId}>Password</FieldLabel>
        <div className="relative">
          <Input
            id={passwordId}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            disabled={isPending}
            className="pr-10"
            required
          />
          <button
            type="button"
            onClick={() => setShowPassword((visible) => !visible)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 flex w-10 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        <FieldError errors={[{ message: state.fieldErrors?.password }]} />
      </Field>

      <Button type="submit" size="lg" className="mt-2 w-full" disabled={isPending}>
        {isPending ? <LoaderCircle className="animate-spin" data-icon="inline-start" /> : <LogIn data-icon="inline-start" />}
        {isPending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  );
}
