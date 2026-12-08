"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { sendNewListingToAdmin } from "@/lib/emails";
import type { ActionState } from "@/lib/actions/types";

export async function submitForReviewAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const businessId = String(formData.get("businessId") ?? "");

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    return { error: "لازم تدخل الأول." };
  }

  const { data: business, error } = await supabase
    .from("businesses")
    .update({ status: "pending" })
    .eq("id", businessId)
    .eq("seller_id", userId)
    .in("status", ["draft", "rejected"])
    .select("title")
    .single();

  if (error || !business) {
    return { error: "مقدرناش نبعت البيزنس ده للمراجعة." };
  }

  const adminEmail = process.env.ADMIN_EMAIL;

  if (adminEmail) {
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", userId)
      .single();

    try {
      await sendNewListingToAdmin({
        adminEmail,
        businessTitle: business.title,
        sellerName: profile?.full_name ?? "بايع",
      });
    } catch {
      // The listing still goes to review even if the notification email cannot be sent.
    }
  }

  revalidatePath("/seller");
  revalidatePath("/admin/review");
  return { success: true };
}
