"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { sendBusinessApproved, sendBusinessRejected } from "@/lib/emails";
import type { ActionState } from "@/lib/actions/types";

async function requireAdmin() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;

  if (!userId) {
    throw new Error("unauthorized");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .single();

  if (profile?.role !== "admin") {
    throw new Error("forbidden");
  }

  return { supabase, userId };
}

async function sellerEmail(
  supabase: Awaited<ReturnType<typeof createClient>>,
  sellerId: string
) {
  const { data } = await supabase
    .from("profiles")
    .select("email")
    .eq("id", sellerId)
    .single();

  return data?.email ?? null;
}

export async function approveBusinessAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const businessId = String(formData.get("businessId") ?? "");

  try {
    const { supabase, userId } = await requireAdmin();

    const { data, error } = await supabase
      .from("businesses")
      .update({
        status: "approved",
        published_at: new Date().toISOString(),
        reviewed_at: new Date().toISOString(),
        reviewed_by: userId,
        rejection_reason: null,
      })
      .eq("id", businessId)
      .select("title, seller_id")
      .single();

    if (error || !data) {
      return { error: "مقدرناش ننشر البيزنس ده." };
    }

    const email = await sellerEmail(supabase, data.seller_id);

    if (email) {
      try {
        await sendBusinessApproved(email, data.title);
      } catch {
        // Publishing stands even when the notification cannot be sent.
      }
    }

    revalidatePath("/admin/review");
    revalidatePath("/businesses");
    return { success: true };
  } catch {
    return { error: "الإجراء ده للأدمن بس." };
  }
}

export async function rejectBusinessAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const businessId = String(formData.get("businessId") ?? "");
  const reason = String(formData.get("reason") ?? "").trim();

  if (reason.length < 10) {
    return { error: "اكتب 10 حروف على الأقل البايع يقدر يتصرف على أساسها." };
  }

  try {
    const { supabase, userId } = await requireAdmin();

    const { data, error } = await supabase
      .from("businesses")
      .update({
        status: "rejected",
        rejection_reason: reason,
        reviewed_at: new Date().toISOString(),
        reviewed_by: userId,
      })
      .eq("id", businessId)
      .select("title, seller_id")
      .single();

    if (error || !data) {
      return { error: "مقدرناش نرفض البيزنس ده." };
    }

    const email = await sellerEmail(supabase, data.seller_id);

    if (email) {
      try {
        await sendBusinessRejected(email, data.title, reason);
      } catch {
        // The rejection stands even when the notification cannot be sent.
      }
    }

    revalidatePath("/admin/review");
    return { success: true };
  } catch {
    return { error: "الإجراء ده للأدمن بس." };
  }
}
