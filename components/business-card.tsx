import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { ValuationBadge } from "@/components/valuation-badge";
import { GOVERNORATE_LABELS, INDUSTRY_LABELS } from "@/lib/constants";

type CardBusiness = {
  id: string;
  title: string;
  industry: string;
  governorate: string;
  asking_price_egp: number;
  sale_type: string;
  valuation: string | null;
  business_photos: { storage_path: string }[];
};

export async function BusinessCard({ business }: { business: CardBusiness }) {
  const supabase = await createClient();
  const first = business.business_photos?.[0]?.storage_path;
  const image = first
    ? supabase.storage.from("business-photos").getPublicUrl(first).data.publicUrl
    : null;

  return (
    <Link
      href={`/businesses/${business.id}`}
      className="group overflow-hidden rounded-lg border transition hover:border-foreground/30"
    >
      <div className="aspect-[4/3] bg-muted">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={business.title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
            مفيش صورة
          </div>
        )}
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-medium leading-6 group-hover:underline">{business.title}</h2>
          <ValuationBadge valuation={business.valuation} />
        </div>
        <p className="text-sm text-muted-foreground">
          {INDUSTRY_LABELS[business.industry] ?? business.industry} ·{" "}
          {GOVERNORATE_LABELS[business.governorate] ?? business.governorate}
        </p>
        <p className="text-sm font-semibold">
          {business.asking_price_egp.toLocaleString("en-US")} جنيه
          {business.sale_type === "partial" ? " · حصة" : ""}
        </p>
      </div>
    </Link>
  );
}
