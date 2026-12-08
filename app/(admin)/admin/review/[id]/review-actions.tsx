"use client";

import { useActionState } from "react";
import { approveBusinessAction, rejectBusinessAction } from "@/lib/actions/review";
import type { ActionState } from "@/lib/actions/types";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const initialState: ActionState = {};

export function ReviewActions({ businessId }: { businessId: string }) {
  const [approveState, approveAction, approving] = useActionState(
    approveBusinessAction,
    initialState
  );
  const [rejectState, rejectAction, rejecting] = useActionState(
    rejectBusinessAction,
    initialState
  );

  return (
    <div className="space-y-6 rounded-lg border p-4">
      <form action={approveAction} className="space-y-2">
        <input type="hidden" name="businessId" value={businessId} />
        <Button type="submit" disabled={approving}>
          {approving ? "بينشر..." : "وافق وانشر"}
        </Button>
        {approveState.error ? <p className="text-sm text-destructive">{approveState.error}</p> : null}
        {approveState.success ? <p className="text-sm text-teal-700">اتنشر، والبريد اتبعت للبايع.</p> : null}
      </form>

      <form action={rejectAction} className="space-y-2 border-t pt-4">
        <input type="hidden" name="businessId" value={businessId} />
        <Label htmlFor="reason">سبب الرفض (البايع هيقرأه)</Label>
        <Textarea id="reason" name="reason" rows={3} required />
        <Button type="submit" variant="destructive" disabled={rejecting}>
          {rejecting ? "بيبعت..." : "ارفض واشرح السبب"}
        </Button>
        {rejectState.error ? <p className="text-sm text-destructive">{rejectState.error}</p> : null}
        {rejectState.success ? <p className="text-sm text-teal-700">اترفض، والبريد اتبعت للبايع.</p> : null}
      </form>
    </div>
  );
}
