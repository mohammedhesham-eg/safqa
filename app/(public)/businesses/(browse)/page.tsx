import { listPublishedBusinesses } from "@/lib/queries/businesses";
import { brand } from "@/lib/brand";
import { BusinessCard } from "@/components/business-card";
import { FilterBar } from "@/components/filter-bar";
import { Pagination } from "@/components/pagination";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function one(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export const metadata = {
  title: `بيزنسات للبيع | ${brand.nameAr}`,
  description: "بيزنسات للبيع في مصر، بعد مراجعة قبل العرض.",
};

export default async function BrowsePage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;

  const result = await listPublishedBusinesses({
    industry: one(params.industry),
    governorate: one(params.governorate),
    saleType: (one(params.saleType) === "full" || one(params.saleType) === "partial")
      ? (one(params.saleType) as "full" | "partial")
      : undefined,
    minPrice: one(params.min) ? Number(one(params.min)) : undefined,
    maxPrice: one(params.max) ? Number(one(params.max)) : undefined,
    q: one(params.q),
    page: one(params.page) ? Number(one(params.page)) : 1,
    sort: (one(params.sort) as "newest" | "price_asc" | "price_desc") ?? "newest",
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">بيزنسات للبيع</h1>
        <p className="text-sm text-muted-foreground">{result.total} بيزنس معروض</p>
      </div>

      <FilterBar />

      {result.rows.length === 0 ? (
        <p className="rounded-lg border border-dashed p-10 text-center text-muted-foreground">
          مفيش حاجة مطابقة للفلاتر دي. جرّب توسّع نطاق السعر أو تشيل فلتر.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {result.rows.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
        </div>
      )}

      <Pagination page={result.page} pageCount={result.pageCount} />
    </div>
  );
}
