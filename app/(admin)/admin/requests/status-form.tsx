"use client";

import { useActionState } from "react";
import { setRequestStatusAction } from "@/lib/actions/request-status";
import type { ActionState } from "@/lib/actions/types";
import { Button } from "@/components/ui/button";

const initialState: ActionState = {};

const labels: Record<string, string> = {
  new: "جديد",
  contacted: "اتواصلنا",
  closed: "اتقفل",
  rejected: "مش ماشي",
};

export function RequestStatusForm({ requestId, status }: { requestId: string; status: string }) {
  const [state, formAction, pending] = useActionState(setRequestStatusAction, initialState);

  return (
    <form action={formAction} className="flex items-center gap-2">
      <input type="hidden" name="requestId" value={requestId} />
      <select
        name="status"
        defaultValue={status}
        className="h-8 rounded-md border bg-transparent px-2 text-sm"
      >
        {Object.entries(labels).map(([value, label]) => (
          <option key={value} value={value}>{label}</option>
        ))}
      </select>
      <Button type="submit" size="sm" variant="outline" disabled={pending}>
        {pending ? "بيتحفظ..." : "احفظ"}
      </Button>
      {state.error ? <span className="text-sm text-destructive">{state.error}</span> : null}
    </form>
  );
}
