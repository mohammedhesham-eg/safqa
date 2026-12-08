"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/actions/types";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

export async function uploadPhotoAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const businessId = String(formData.get("businessId") ?? "");
  const file = formData.get("file");

  if (!(file instanceof File) || file.size === 0) {
    return { error: "اختار صورة الأول." };
  }

  if (!ALLOWED.includes(file.type)) {
    return { error: "JPG أو PNG أو WebP بس." };
  }

  if (file.size > MAX_BYTES) {
    return { error: "أكبر حجم 5 ميجا." };
  }

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    return { error: "لازم تدخل الأول." };
  }

  const { data: business } = await supabase
    .from("businesses")
    .select("id")
    .eq("id", businessId)
    .eq("seller_id", userId)
    .maybeSingle();

  if (!business) {
    return { error: "البيزنس مش موجود." };
  }

  const extension = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
  const path = `${businessId}/${Date.now()}.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from("business-photos")
    .upload(path, file, { upsert: false, contentType: file.type });

  if (uploadError) {
    return { error: "الرفع فشل." };
  }

  const { error: rowError } = await supabase.from("business_photos").insert({
    business_id: businessId,
    storage_path: path,
  });

  if (rowError) {
    return { error: "الصورة اترفعت بس السجل متسجلش." };
  }

  revalidatePath(`/seller/businesses/${businessId}/documents`);
  return { success: true };
}
