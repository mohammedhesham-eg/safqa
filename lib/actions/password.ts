"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { passwordSchema } from "@/lib/schemas/auth";
import type { ActionState } from "@/lib/actions/types";

export async function forgotPasswordAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = z.email().safeParse(formData.get("email"));

  if (!parsed.success) {
    return { error: "اكتب إيميل صحيح" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data, {
    redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback?next=/reset-password`,
  });

  if (error) {
    const message = error.message.toLowerCase();
    if (message.includes("rate limit")) {
      return { error: "بعتنا إيميلات كتير في وقت قصير. جرّب تاني بعد شوية." };
    }
    return { error: "مقدرناش نبعت لينك الاسترجاع. جرّب تاني." };
  }

  return { success: true };
}

export async function updatePasswordAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = passwordSchema.safeParse(formData.get("password"));

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "الباسورد مش صالح" };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({ password: parsed.data });

  if (error) {
    return { error: error.message };
  }

  return { success: true };
}
