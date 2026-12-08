"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function toggleFavoriteAction(businessId: string) {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    return { error: "signin" as const };
  }

  const { data: existing } = await supabase
    .from("favorites")
    .select("business_id")
    .eq("user_id", userId)
    .eq("business_id", businessId)
    .maybeSingle();

  if (existing) {
    const { error } = await supabase
      .from("favorites")
      .delete()
      .eq("user_id", userId)
      .eq("business_id", businessId);
    if (error) return { error: "db" as const };
  } else {
    const { error } = await supabase
      .from("favorites")
      .insert({ user_id: userId, business_id: businessId });
    if (error) return { error: "db" as const };
  }

  revalidatePath("/favorites");
  revalidatePath(`/businesses/${businessId}`);
  return { ok: true as const };
}
