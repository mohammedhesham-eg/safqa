import { createClient } from "@/lib/supabase/server";

export const PAGE_SIZE = 12;

export type BrowseParams = {
  industry?: string;
  governorate?: string;
  saleType?: "full" | "partial";
  minPrice?: number;
  maxPrice?: number;
  q?: string;
  page?: number;
  sort?: "newest" | "price_asc" | "price_desc";
};

export async function listPublishedBusinesses(params: BrowseParams) {
  const supabase = await createClient();
  const page = Math.max(1, params.page ?? 1);
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let query = supabase
    .from("businesses")
    .select(
      "id, title, industry, governorate, city, asking_price_egp, sale_type, valuation, created_at, business_photos(storage_path)",
      { count: "exact" }
    )
    .eq("status", "approved");

  if (params.industry) query = query.eq("industry", params.industry);
  if (params.governorate) query = query.eq("governorate", params.governorate);
  if (params.saleType === "full" || params.saleType === "partial") {
    query = query.eq("sale_type", params.saleType);
  }
  if (params.minPrice) query = query.gte("asking_price_egp", params.minPrice);
  if (params.maxPrice) query = query.lte("asking_price_egp", params.maxPrice);
  if (params.q) query = query.ilike("title", `%${params.q}%`);

  if (params.sort === "price_asc") {
    query = query.order("asking_price_egp", { ascending: true });
  } else if (params.sort === "price_desc") {
    query = query.order("asking_price_egp", { ascending: false });
  } else {
    query = query.order("created_at", { ascending: false });
  }

  const { data, count, error } = await query.range(from, to);

  if (error) {
    throw new Error(error.message);
  }

  return {
    rows: data ?? [],
    total: count ?? 0,
    page,
    pageCount: Math.max(1, Math.ceil((count ?? 0) / PAGE_SIZE)),
  };
}
