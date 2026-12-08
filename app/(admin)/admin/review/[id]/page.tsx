import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ReviewActions } from "./review-actions";
import { ValuationForm } from "./valuation-form";
import { multipleOfAnnualProfit, suggestValuation } from "@/lib/valuation";
import { GOVERNORATE_LABELS, INDUSTRY_LABELS } from "@/lib/constants";

export default async function ReviewDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .single();

  if (profile?.role !== "admin") {
    redirect("/dashboard");
  }

  const { data: business } = await supabase
    .from("businesses")
    .select("*")
    .eq("id", id)
    .maybeSingle();

  if (!business) {
    notFound();
  }

  const { data: documents } = await supabase
    .from("business_documents")
    .select("id, kind, file_name, storage_path")
    .eq("business_id", id);

  const signed = await Promise.all(
    (documents ?? []).map(async (document) => {
      const { data } = await supabase.storage
        .from("business-documents")
        .createSignedUrl(document.storage_path, 60 * 60);

      return { ...document, url: data?.signedUrl ?? null };
    })
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">{business.title}</h1>

      <dl className="grid gap-2 text-sm sm:grid-cols-2">
        <div><dt className="text-muted-foreground">المجال</dt><dd>{INDUSTRY_LABELS[business.industry] ?? business.industry}</dd></div>
        <div><dt className="text-muted-foreground">المحافظة</dt><dd>{GOVERNORATE_LABELS[business.governorate] ?? business.governorate}</dd></div>
        <div><dt className="text-muted-foreground">السعر المطلوب</dt><dd>{business.asking_price_egp.toLocaleString("en-US")} جنيه</dd></div>
        <div><dt className="text-muted-foreground">نوع البيع</dt><dd>{business.sale_type === "full" ? "بيع كامل" : `بيع ${business.share_percent ?? 0}%`}</dd></div>
        <div><dt className="text-muted-foreground">إيراد الشهر</dt><dd>{business.monthly_revenue_egp?.toLocaleString("en-US") ?? "-"}</dd></div>
        <div><dt className="text-muted-foreground">ربح الشهر</dt><dd>{business.monthly_profit_egp?.toLocaleString("en-US") ?? "-"}</dd></div>
      </dl>

      <p className="whitespace-pre-line">{business.description}</p>

      <section className="space-y-2">
        <h2 className="font-medium">المستندات</h2>
        <ul className="space-y-1 text-sm">
          {signed.map((document) => (
            <li key={document.id}>
              {document.url ? (
                <a href={document.url} target="_blank" rel="noreferrer" className="underline">
                  {document.kind}: {document.file_name}
                </a>
              ) : (
                <span className="text-muted-foreground">{document.kind}: اللينك فشل</span>
              )}
            </li>
          ))}
        </ul>
      </section>

      <ReviewActions businessId={business.id} />

      <ValuationForm
        businessId={business.id}
        valuation={business.valuation}
        note={business.valuation_note}
        suggestedMultiple={multipleOfAnnualProfit(
          business.asking_price_egp,
          business.monthly_profit_egp ?? 0
        )}
        suggestion={suggestValuation(
          multipleOfAnnualProfit(business.asking_price_egp, business.monthly_profit_egp ?? 0)
        )}
      />
    </div>
  );
}
