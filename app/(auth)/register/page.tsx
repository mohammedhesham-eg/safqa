"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { registerAction } from "@/lib/actions/auth";
import type { ActionState } from "@/lib/actions/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initialState: ActionState = {};

export default function RegisterPage() {
  const [state, formAction, pending] = useActionState(registerAction, initialState);
  const [role, setRole] = useState<"seller" | "buyer">("buyer");

  if (state.success) {
    return (
      <div className="space-y-3 text-center">
        <h1 className="text-2xl font-semibold">بص على إيميلك</h1>
        <p className="text-muted-foreground">
          بعتنالك لينك تأكيد. افتحه وحسابك يبقى جاهز.
        </p>
        <Link href="/login" className="underline">
          رجوع للدخول
        </Link>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <h1 className="text-2xl font-semibold">إنشاء حساب</h1>

      <input type="hidden" name="role" value={role} />

      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant={role === "buyer" ? "default" : "outline"}
          onClick={() => setRole("buyer")}
        >
          عايز أشتري
        </Button>
        <Button
          type="button"
          variant={role === "seller" ? "default" : "outline"}
          onClick={() => setRole("seller")}
        >
          عايز أبيع
        </Button>
      </div>

      <div className="space-y-2">
        <Label htmlFor="fullName">الاسم</Label>
        <Input id="fullName" name="fullName" required />
        {state.fieldErrors?.fullName ? (
          <p className="text-sm text-destructive">{state.fieldErrors.fullName[0]}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">الإيميل</Label>
        <Input id="email" name="email" type="email" autoComplete="email" required />
        {state.fieldErrors?.email ? (
          <p className="text-sm text-destructive">{state.fieldErrors.email[0]}</p>
        ) : null}
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">الباسورد</Label>
        <Input id="password" name="password" type="password" autoComplete="new-password" required />
        {state.fieldErrors?.password ? (
          <p className="text-sm text-destructive">{state.fieldErrors.password[0]}</p>
        ) : null}
      </div>

      {state.error ? <p className="text-sm text-destructive">{state.error}</p> : null}

      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "بيتعمل..." : "إنشاء الحساب"}
      </Button>

      <p className="text-sm text-muted-foreground">
        عندك حساب؟{" "}
        <Link href="/login" className="underline">
          ادخل
        </Link>
      </p>
    </form>
  );
}
