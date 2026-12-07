"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import type { ActionState } from "@/lib/actions/types";

/**
 * Standard handling for a server action result: toast on error or success,
 * then navigate/refresh. Keeps every admin form's success handling identical.
 */
export function useActionToasts(state: ActionState, onSuccess?: () => void) {
  const router = useRouter();
  const last = useRef<ActionState | undefined>(undefined);

  useEffect(() => {
    if (state === last.current) return;
    last.current = state;
    if (!state.success && !state.error) return;

    if (state.error) {
      toast.error(state.error);
      return;
    }

    if (state.message) toast.success(state.message);
    onSuccess?.();
    if (state.redirectTo) router.push(state.redirectTo);
    router.refresh();
    // onSuccess is intentionally not a dependency: it only runs for a new result.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, router]);
}

/** True while the page has changes that were not saved yet. */
export function hasChanges(current: unknown, saved: unknown): boolean {
  return JSON.stringify(current) !== JSON.stringify(saved);
}
