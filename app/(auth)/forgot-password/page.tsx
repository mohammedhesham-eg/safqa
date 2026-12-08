"use client";

import { useActionState } from "react";
import Link from "next/link";
import { forgotPasswordAction } from "@/lib/actions/password";
import type { ActionState } from "@/lib/actions/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: ActionState = {};

export default function ForgotPasswordPage() {
  const [state, formAction, pending] = useActionState(forgotPasswordAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <h1 className="text-2xl font-semibold">نسيت الباسورد</h1>

      {state.success ? (
        <p className="text-sm text-muted-foreground">
          لو الإيميل ده عليه حساب، لينك الاسترجاع في السكة.
        </p>
      ) : null}

      <div className="space-y-2">
        <Label htmlFor="email">الإيميل</Label>
        <Input id="email" name="email" type="email" required />
      </div>

      {state.error ? <p className="text-sm text-destructive">{state.error}</p> : null}

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "بيبعت..." : "ابعت لينك الاسترجاع"}
      </Button>

      <p className="text-sm text-muted-foreground">
        <Link href="/login" className="underline">
          رجوع للدخول
        </Link>
      </p>
    </form>
  );
}
