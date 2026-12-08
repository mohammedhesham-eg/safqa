import { notFound } from "next/navigation";
import { brand } from "@/lib/brand";
import { createClient } from "@/lib/supabase/server";
import { ValuationNote } from "@/components/valuation-note";
import { GOVERNORATE_LABELS, INDUSTRY_LABELS } from "@/lib/constants";
import { Gallery } from "./gallery";
import { ContactLinks } from "./contact";
import { PurchaseCta } from "./purchase-cta";
import { FavoriteButton } from "@/components/favorite-button";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("businesses")
    .select("title, description")
    .eq("id", id)
    .eq("status", "approved")
    .maybeSingle();

  // notFound() here, not only in the page body: in Next 16 the page shell is
  // streamed, so a notFound() thrown during render keeps the 200 status.
  // Metadata resolves before streaming starts, so the response is a real 404.
  if (!data) {
    notFound();
  }

  return {
    title: `${data.title} | ${brand.nameAr}`,
    description: data.description.slice(0, 155),
  };
}

export default async function BusinessPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: business } = await supabase
    .from("businesses")
    .select(
      "id, title, industry, governorate, city, description, established_year, employees, asking_price_egp, sale_type, share_percent, monthly_revenue_egp, monthly_profit_egp, assets_included, social_links, valuation, valuation_note, seller_id"
    )
    .eq("id", id)
    .eq("status", "approved")
    .maybeSingle();

  if (!business) {
    notFound();
  }

  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;
  let saved = false;

  if (userId) {
    const { data: favorite } = await supabase
      .from("favorites")
      .select("business_id")
      .eq("user_id", userId)
      .eq("business_id", business.id)
      .maybeSingle();
    saved = Boolean(favorite);
  }

  const links = (business.social_links ?? {}) as {
    facebook?: string | null;
    instagram?: string | null;
    website?: string | null;
  };

  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">{business.title}</h1>
        <p className="text-sm text-muted-foreground">
          {INDUSTRY_LABELS[business.industry] ?? business.industry} ·{" "}
          {GOVERNORATE_LABELS[business.governorate] ?? business.governorate}
          {business.city ? ` · ${business.city}` : ""}
          {business.established_year ? ` · اتأسس ${business.established_year}` : ""}
        </p>
        <p className="text-xl font-semibold">
          {business.asking_price_egp.toLocaleString("en-US")} جنيه
          {business.sale_type === "partial" && business.share_percent
            ? ` مقابل ${business.share_percent}%`
            : " · بيع كامل"}
        </p>
        <ValuationNote valuation={business.valuation} note={business.valuation_note} />
        {userId && userId !== business.seller_id ? (
          <FavoriteButton businessId={business.id} initial={saved} />
        ) : null}
      </header>

      <Gallery businessId={business.id} title={business.title} />

      <p dir="auto" className="whitespace-pre-line leading-7">
        {business.description}
      </p>

      <dl className="grid gap-3 rounded-lg border p-4 text-sm sm:grid-cols-3">
        <div>
          <dt className="text-muted-foreground">الإيراد الشهري</dt>
          <dd className="font-medium">
            {business.monthly_revenue_egp?.toLocaleString("en-US") ?? "-"} جنيه
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">الربح الشهري</dt>
          <dd className="font-medium">
            {business.monthly_profit_egp?.toLocaleString("en-US") ?? "-"} جنيه
          </dd>
        </div>
        <div>
          <dt className="text-muted-foreground">عدد الموظفين</dt>
          <dd className="font-medium">{business.employees ?? "-"}</dd>
        </div>
      </dl>

      {business.assets_included ? (
        <section className="space-y-1">
          <h2 className="font-medium">الأصول اللي بتتنقل</h2>
          <p dir="auto" className="whitespace-pre-line text-sm text-muted-foreground">
            {business.assets_included}
          </p>
        </section>
      ) : null}

      <ContactLinks links={links} />

      <PurchaseCta businessId={business.id} sellerId={business.seller_id} />
    </article>
  );
}
