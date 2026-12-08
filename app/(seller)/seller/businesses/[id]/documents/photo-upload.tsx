"use client";

import { useActionState } from "react";
import { uploadPhotoAction } from "@/lib/actions/photos";
import type { ActionState } from "@/lib/actions/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: ActionState = {};

export function PhotoUpload({ businessId }: { businessId: string }) {
  const [state, formAction, pending] = useActionState(uploadPhotoAction, initialState);

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="businessId" value={businessId} />
      <Input type="file" name="file" accept="image/jpeg,image/png,image/webp" className="max-w-xs" />
      <Button type="submit" variant="outline" disabled={pending}>
        {pending ? "بيرفع..." : "ارفع صورة"}
      </Button>
      {state.error ? <p className="w-full text-sm text-destructive">{state.error}</p> : null}
      {state.success ? <p className="w-full text-sm text-teal-700">الصورة اترفعت.</p> : null}
    </form>
  );
}
