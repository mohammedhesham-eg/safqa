"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/actions/types";

const STATUSES = ["new", "contacted", "closed", "rejected"] as const;

export async function setRequestStatusAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const requestId = String(formData.get("requestId") ?? "");
  const status = String(formData.get("status") ?? "");

  if (!STATUSES.includes(status as (typeof STATUSES)[number])) {
    return { error: "حالة غير معروفة." };
  }

  const supabase = await createClient();
  const { error } = await supabase
    .from("purchase_requests")
    .update({ status: status as (typeof STATUSES)[number] })
    .eq("id", requestId);

  if (error) {
    return { error: "مقدرناش نحفظ." };
  }

  revalidatePath("/admin/requests");
  revalidatePath("/requests");
  return { success: true };
}
