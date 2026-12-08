import { notFound, redirect } from "next/navigation";
import { brand } from "@/lib/brand";
import { createClient } from "@/lib/supabase/server";
import { RequestForm } from "./request-form";

export const metadata = { title: `طلب شراء | ${brand.nameAr}` };

export default async function RequestPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    redirect(`/login?next=/businesses/${id}/request`);
  }

  const { data: business } = await supabase
    .from("businesses")
    .select("id, title, asking_price_egp, seller_id")
    .eq("id", id)
    .eq("status", "approved")
    .maybeSingle();

  if (!business || business.seller_id === userId) {
    notFound();
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">اطلب الشراء</h1>
      <p className="text-sm text-muted-foreground">
        {business.title} · {business.asking_price_egp.toLocaleString("en-US")} جنيه
      </p>
      <RequestForm businessId={business.id} />
    </div>
  );
}
