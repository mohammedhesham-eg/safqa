import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { GOVERNORATE_LABELS } from "@/lib/constants";

const statusLabel: Record<string, string> = {
  draft: "مسودة",
  pending: "قيد المراجعة",
  approved: "منشور",
  rejected: "مرفوض",
};

export default async function AdminBusinesses() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    redirect("/login");
  }

  const { data: me } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", userId)
    .single();

  if (me?.role !== "admin") {
    redirect("/dashboard");
  }

  const { data: businesses, error } = await supabase
    .from("businesses")
    .select("id, title, status, governorate, asking_price_egp, valuation")
    .order("created_at", { ascending: false })
    .limit(200);

  if (error) {
    throw new Error(error.message);
  }

  const rows = businesses ?? [];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">كل البيزنسات</h1>
      <ul className="divide-y rounded-lg border">
        {rows.map((business) => (
          <li key={business.id} className="px-4 py-3">
            <Link href={`/admin/review/${business.id}`} className="font-medium hover:underline">
              {business.title}
            </Link>
            <p className="text-sm text-muted-foreground">
              {GOVERNORATE_LABELS[business.governorate] ?? business.governorate} ·{" "}
              {business.asking_price_egp.toLocaleString("en-US")} جنيه ·{" "}
              {statusLabel[business.status] ?? business.status}
              {business.valuation ? ` · ${business.valuation}` : ""}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
