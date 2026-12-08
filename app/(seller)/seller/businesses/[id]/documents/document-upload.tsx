"use client";

import { useActionState } from "react";
import { uploadDocumentAction } from "@/lib/actions/documents";
import type { ActionState } from "@/lib/actions/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: ActionState = {};

export function DocumentUpload({ businessId, kind }: { businessId: string; kind: string }) {
  const [state, formAction, pending] = useActionState(uploadDocumentAction, initialState);

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="businessId" value={businessId} />
      <input type="hidden" name="kind" value={kind} />
      <Input type="file" name="file" accept="application/pdf,image/jpeg,image/png" className="max-w-xs" />
      <Button type="submit" variant="outline" disabled={pending}>
        {pending ? "بيرفع..." : "ارفع"}
      </Button>
      {state.error ? <p className="w-full text-sm text-destructive">{state.error}</p> : null}
      {state.success ? <p className="w-full text-sm text-teal-700">اترفع.</p> : null}
    </form>
  );
}
