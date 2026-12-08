"use client";

import { useActionState } from "react";
import { submitForReviewAction } from "@/lib/actions/submit";
import type { ActionState } from "@/lib/actions/types";
import { Button } from "@/components/ui/button";

const initialState: ActionState = {};

export function SubmitButton({ businessId }: { businessId: string }) {
  const [state, formAction, pending] = useActionState(submitForReviewAction, initialState);

  return (
    <form action={formAction} className="space-y-2">
      <input type="hidden" name="businessId" value={businessId} />
      {state.error ? <p className="text-sm text-destructive">{state.error}</p> : null}
      {state.success ? <p className="text-sm text-teal-700">اتبعت للمراجعة.</p> : null}
      <Button type="submit" disabled={pending}>
        {pending ? "بيبعت..." : "ابعت للمراجعة"}
      </Button>
    </form>
  );
}
