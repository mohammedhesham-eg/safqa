"use client";

import { useActionState } from "react";
import { setValuationAction } from "@/lib/actions/valuation";
import type { ActionState } from "@/lib/actions/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ValuationNote } from "@/components/valuation-note";

const initialState: ActionState = {};

export function ValuationForm({
  businessId,
  valuation,
  note,
  suggestedMultiple,
  suggestion,
}: {
  businessId: string;
  valuation: string | null;
  note: string | null;
  suggestedMultiple: number | null;
  suggestion: string | null;
}) {
  const [state, formAction, pending] = useActionState(setValuationAction, initialState);

  return (
    <div className="space-y-3 rounded-lg border p-4">
      <h2 className="font-medium">التقييم</h2>

      <p className="text-sm text-muted-foreground">
        مضاعف الربح السنوي:{" "}
        {suggestedMultiple === null ? "مش معروف (مفيش ربح مسجل)" : `${suggestedMultiple}×`}
        {suggestion ? ` · المقترح: ${suggestion}` : ""}
      </p>

      <ValuationNote valuation={valuation} note={note} />

      <form action={formAction} className="space-y-2">
        <input type="hidden" name="businessId" value={businessId} />

        <div className="space-y-2">
          <Label htmlFor="valuation">التقييم</Label>
          <select
            id="valuation"
            name="valuation"
            defaultValue={valuation ?? ""}
            className="h-9 w-full rounded-md border bg-transparent px-3 text-sm"
          >
            <option value="">بدون تقييم</option>
            <option value="overpriced">غالي</option>
            <option value="bargain">لقطة</option>
            <option value="below_value">أقل من قيمته</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="note">سطر السبب</Label>
          <Input id="note" name="note" defaultValue={note ?? ""} />
        </div>

        <Button type="submit" variant="outline" disabled={pending}>
          {pending ? "بيتحفظ..." : "احفظ التقييم"}
        </Button>

        {state.error ? <p className="text-sm text-destructive">{state.error}</p> : null}
        {state.success ? <p className="text-sm text-teal-700">التقييم اتحفظ.</p> : null}
      </form>
    </div>
  );
}
