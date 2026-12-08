"use client";

import { useActionState } from "react";
import { createPurchaseRequestAction } from "@/lib/actions/purchase-request";
import type { ActionState } from "@/lib/actions/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { FormMessage } from "@/components/form-message";

const initialState: ActionState = {};

export function RequestForm({ businessId }: { businessId: string }) {
  const [state, formAction, pending] = useActionState(
    createPurchaseRequestAction,
    initialState
  );

  if (state.success) {
    return (
      <div className="rounded-lg border border-primary/30 bg-primary/5 p-4 text-sm">
        <p className="font-medium">الطلب اتبعت.</p>
        <p>فريقنا استلمه، وفيه تأكيد على بريدك. تقدر تتابعه من صفحة طلباتي.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="business_id" value={businessId} />

      <div className="space-y-2">
        <Label htmlFor="message">ليه البيزنس ده، وإزاي هتديره</Label>
        <Textarea id="message" name="message" rows={5} required />
        {state.fieldErrors?.message ? (
          <p className="text-sm text-destructive">{state.fieldErrors.message[0]}</p>
        ) : null}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="budget_egp">ميزانيتك (جنيه، اختياري)</Label>
          <Input id="budget_egp" name="budget_egp" type="number" />
          {state.fieldErrors?.budget_egp ? (
            <p className="text-sm text-destructive">{state.fieldErrors.budget_egp[0]}</p>
          ) : null}
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">تليفون</Label>
          <Input id="phone" name="phone" inputMode="tel" required />
          {state.fieldErrors?.phone ? (
            <p className="text-sm text-destructive">{state.fieldErrors.phone[0]}</p>
          ) : null}
        </div>
      </div>

      <FormMessage error={state.error} />

      <Button type="submit" disabled={pending}>
        {pending ? "بيتبعت..." : "ابعت الطلب"}
      </Button>
    </form>
  );
}
