"use client";

import { useTransition } from "react";
import { LoaderCircle, LogOut } from "lucide-react";

import { logout } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";

type SignOutButtonProps = {
  /** Renders just the icon (used in the compact mobile header). */
  iconOnly?: boolean;
};

/** Signs the admin out. The server action clears the session and redirects to the login page. */
export function SignOutButton({ iconOnly = false }: SignOutButtonProps) {
  const [isPending, startTransition] = useTransition();

  if (iconOnly) {
    return (
      <Button
        variant="outline"
        size="icon"
        aria-label="Sign out"
        title="Sign out"
        disabled={isPending}
        onClick={() => startTransition(() => { void logout(); })}
      >
        {isPending ? <LoaderCircle className="animate-spin" /> : <LogOut />}
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      className="w-full justify-start text-muted-foreground hover:text-foreground"
      disabled={isPending}
      onClick={() => startTransition(() => { void logout(); })}
    >
      {isPending ? <LoaderCircle className="animate-spin" data-icon="inline-start" /> : <LogOut data-icon="inline-start" />}
      Sign out
    </Button>
  );
}
