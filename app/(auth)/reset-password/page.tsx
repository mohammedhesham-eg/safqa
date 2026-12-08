"use client";

import { useActionState } from "react";
import Link from "next/link";
import { updatePasswordAction } from "@/lib/actions/password";
import type { ActionState } from "@/lib/actions/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: ActionState = {};

export default function ResetPasswordPage() {
  const [state, formAction, pending] = useActionState(updatePasswordAction, initialState);

  if (state.success) {
    return (
      <div className="space-y-3 text-center">
        <h1 className="text-2xl font-semibold">الباسورد اتغير</h1>
        <Link href="/login" className="underline">
          ادخل بالباسورد الجديد
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <h1 className="text-2xl font-semibold">باسورد جديد</h1>

      <div className="space-y-2">
        <Label htmlFor="password">الباسورد الجديد</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" required />
        {state.fieldErrors?.password ? (
          <p className="text-sm text-destructive">{state.fieldErrors.password[0]}</p>
        ) : null}
      </div>

      {state.error ? <p className="text-sm text-destructive">{state.error}</p> : null}

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "بيتحفظ..." : "احفظ الباسورد"}
      </Button>
    </form>
  );
}
