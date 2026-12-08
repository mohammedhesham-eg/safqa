"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { businessSchema } from "@/lib/schemas/business";
import type { ActionState } from "@/lib/actions/types";

export async function saveBusinessAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const parsed = businessSchema.safeParse({
    title: formData.get("title"),
    industry: formData.get("industry"),
    governorate: formData.get("governorate"),
    city: formData.get("city") ?? "",
    description: formData.get("description"),
    established_year: formData.get("established_year"),
    employees: formData.get("employees"),
    asking_price_egp: formData.get("asking_price_egp"),
    sale_type: formData.get("sale_type"),
    share_percent: formData.get("share_percent") ?? undefined,
    monthly_revenue_egp: formData.get("monthly_revenue_egp"),
    monthly_profit_egp: formData.get("monthly_profit_egp"),
    assets_included: formData.get("assets_included") ?? "",
    facebook: formData.get("facebook") ?? "",
    instagram: formData.get("instagram") ?? "",
    website: formData.get("website") ?? "",
  });

  if (!parsed.success) {
    return { fieldErrors: z.flattenError(parsed.error).fieldErrors };
  }

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    return { error: "لازم تدخل الأول." };
  }

  const data = parsed.data;

  const { data: created, error } = await supabase
    .from("businesses")
    .insert({
      seller_id: userId,
      title: data.title,
      industry: data.industry,
      governorate: data.governorate,
      city: data.city || null,
      description: data.description,
      established_year: data.established_year,
      employees: data.employees,
      asking_price_egp: data.asking_price_egp,
      sale_type: data.sale_type,
      share_percent: data.sale_type === "partial" ? data.share_percent ?? null : null,
      monthly_revenue_egp: data.monthly_revenue_egp,
      monthly_profit_egp: data.monthly_profit_egp,
      assets_included: data.assets_included || null,
      social_links: {
        facebook: data.facebook || null,
        instagram: data.instagram || null,
        website: data.website || null,
      },
      status: "draft",
    })
    .select("id")
    .single();

  if (error || !created) {
    return { error: "مقدرناش نحفظ البيزنس." };
  }

  revalidatePath("/seller");
  redirect(`/seller/businesses/${created.id}/documents`);
}
