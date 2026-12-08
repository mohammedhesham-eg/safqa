import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";

const statusLabel: Record<string, string> = {
  draft: "مسودة",
  pending: "مستني المراجعة",
  approved: "ظاهر للمشتريين",
  rejected: "مرفوض",
};

export default async function SellerDashboard() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    redirect("/login");
  }

  const { data: businesses, error } = await supabase
    .from("businesses")
    .select("id, title, status, rejection_reason, created_at")
    .eq("seller_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">بيزنساتي</h1>
        <Button asChild>
          <Link href="/seller/businesses/new">بيزنس جديد</Link>
        </Button>
      </div>

      {businesses.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          مفيش بيزنس عندك لسه.
        </p>
      ) : (
        <ul className="divide-y rounded-lg border">
          {businesses.map((business) => (
            <li key={business.id} className="space-y-1 px-4 py-3">
              <div className="flex items-center justify-between">
                <Link href={`/seller/businesses/${business.id}/documents`} className="font-medium">
                  {business.title}
                </Link>
                <span className="text-sm text-muted-foreground">
                  {statusLabel[business.status] ?? business.status}
                </span>
              </div>
              {business.status === "rejected" && business.rejection_reason ? (
                <p className="text-sm text-destructive">السبب: {business.rejection_reason}</p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
