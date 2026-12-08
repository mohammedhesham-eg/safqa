"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { purchaseRequestSchema } from "@/lib/schemas/purchase-request";
import { sendPurchaseRequestToAdmin } from "@/lib/emails/purchase-request-admin";
import { sendPurchaseRequestAck } from "@/lib/emails/purchase-request-buyer";
import type { ActionState } from "@/lib/actions/types";

export async function createPurchaseRequestAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = purchaseRequestSchema.safeParse({
    business_id: formData.get("business_id"),
    message: formData.get("message"),
    budget_egp: formData.get("budget_egp") || undefined,
    phone: formData.get("phone"),
  });

  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    return { error: "لازم تسجّل دخول الأول." };
  }

  const { data: business } = await supabase
    .from("businesses")
    .select("id, title, seller_id, status")
    .eq("id", parsed.data.business_id)
    .eq("status", "approved")
    .maybeSingle();

  if (!business) {
    return { error: "البيزنس ده مش متاح دلوقتي." };
  }

  if (business.seller_id === userId) {
    return { error: "مش ممكن تبعت طلب على بيزنسك." };
  }

  const { data: created, error } = await supabase
    .from("purchase_requests")
    .insert({
      business_id: business.id,
      buyer_id: userId,
      message: parsed.data.message,
      budget_egp: parsed.data.budget_egp ?? null,
      contact_phone: parsed.data.phone,
    })
    .select("id")
    .single();

  if (error) {
    if (error.code === "23505") {
      return { error: "إنت بعت طلب على البيزنس ده قبل كده." };
    }

    return { error: "مقدرناش نحفظ طلبك، جرّب تاني." };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("email, full_name")
    .eq("id", userId)
    .single();

  const adminEmail = process.env.ADMIN_EMAIL;

  // The row is the source of truth; a mail provider being down must never undo it.
  if (adminEmail) {
    try {
      await sendPurchaseRequestToAdmin({
        adminEmail,
        businessTitle: business.title,
        buyerName: profile?.full_name ?? "مشتري",
        buyerEmail: profile?.email ?? "",
        message: parsed.data.message,
        requestId: created.id,
      });
    } catch {
      // ignored on purpose
    }
  }

  if (profile?.email) {
    try {
      await sendPurchaseRequestAck(profile.email, business.title);
    } catch {
      // ignored on purpose
    }
  }

  revalidatePath("/requests");
  revalidatePath("/admin/requests");
  return { success: true };
}
