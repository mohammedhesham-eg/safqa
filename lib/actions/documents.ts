"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/actions/types";

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED = ["application/pdf", "image/jpeg", "image/png"];
const KINDS = ["commercial_register", "tax_card", "financials", "other"];

export async function uploadDocumentAction(
  _prev: ActionState,
  formData: FormData
): Promise<ActionState> {
  const businessId = String(formData.get("businessId") ?? "");
  const kind = String(formData.get("kind") ?? "");
  const file = formData.get("file");

  if (!(file instanceof File) || file.size === 0) {
    return { error: "اختار ملف الأول." };
  }

  if (!KINDS.includes(kind)) {
    return { error: "نوع المستند مش معروف." };
  }

  if (!ALLOWED.includes(file.type)) {
    return { error: "PDF أو JPG أو PNG بس." };
  }

  if (file.size > MAX_BYTES) {
    return { error: "أكبر حجم 10 ميجا." };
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

  const extension = file.name.split(".").pop()?.toLowerCase() ?? "pdf";
  const path = `${businessId}/${kind}-${Date.now()}.${extension}`;

  const { error: uploadError } = await supabase.storage
    .from("business-documents")
    .upload(path, file, { upsert: false, contentType: file.type });

  if (uploadError) {
    return { error: "الرفع فشل. جرّب ملف أصغر." };
  }

  const { error: rowError } = await supabase.from("business_documents").insert({
    business_id: businessId,
    kind,
    storage_path: path,
    file_name: file.name,
  });

  if (rowError) {
    return { error: "الملف اترفع بس السجل متسجلش." };
  }

  revalidatePath(`/seller/businesses/${businessId}/documents`);
  return { success: true };
}
