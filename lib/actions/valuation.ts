"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/actions/types";

const VALUES = ["overpriced", "bargain", "below_value"] as const;

export async function setValuationAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const businessId = String(formData.get("businessId") ?? "");
  const valuation = String(formData.get("valuation") ?? "");
  const note = String(formData.get("note") ?? "").trim();

  if (!VALUES.includes(valuation as (typeof VALUES)[number])) {
    return { error: "اختار تقييم الأول." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("businesses")
    .update({ valuation: valuation as (typeof VALUES)[number], valuation_note: note || null })
    .eq("id", businessId);

  if (error) {
    return { error: "مقدرناش نحفظ التقييم." };
  }

  revalidatePath("/admin");
  revalidatePath(`/businesses/${businessId}`);
  return { success: true };
}
