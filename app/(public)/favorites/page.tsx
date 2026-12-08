import { redirect } from "next/navigation";
import { brand } from "@/lib/brand";
import { createClient } from "@/lib/supabase/server";
import { BusinessCard } from "@/components/business-card";

export const metadata = { title: `المفضلة | ${brand.nameAr}` };

export default async function FavoritesPage() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    redirect("/login?next=/favorites");
  }

  const { data: rows, error } = await supabase
    .from("favorites")
    .select(
      "business_id, businesses(id, title, industry, governorate, asking_price_egp, sale_type, valuation, status, business_photos(storage_path))"
    )
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const visible = (rows ?? [])
    .map((row) => row.businesses)
    .filter((business) => business && business.status === "approved");

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">المفضلة</h1>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-dashed p-10 text-center text-muted-foreground">
          لسه محفظتش حاجة. اتفرج على البيزنسات واضغط «احفظ» على اللي يعجبك.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((business) => (
            <BusinessCard key={business!.id} business={business!} />
          ))}
        </div>
      )}
    </div>
  );
}
