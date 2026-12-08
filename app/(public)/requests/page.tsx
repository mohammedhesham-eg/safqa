import { redirect } from "next/navigation";
import { brand } from "@/lib/brand";
import { createClient } from "@/lib/supabase/server";

const statusLabel: Record<string, string> = {
  new: "وصلنا",
  contacted: "كلمناك",
  closed: "اتقفل",
  rejected: "مش ماشي",
};

export const metadata = { title: `طلباتي | ${brand.nameAr}` };

export default async function MyRequestsPage() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    redirect("/login?next=/requests");
  }

  const { data: requests, error } = await supabase
    .from("purchase_requests")
    .select("id, status, message, created_at, businesses(id, title)")
    .eq("buyer_id", userId)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const rows = requests ?? [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">طلباتي</h1>

      {rows.length === 0 ? (
        <p className="rounded-lg border border-dashed p-10 text-center text-muted-foreground">
          لسه مبعتش طلب على أي بيزنس.
        </p>
      ) : (
        <ul className="divide-y rounded-lg border">
          {rows.map((request) => (
            <li key={request.id} className="space-y-1 px-4 py-3">
              <div className="flex items-center justify-between gap-3">
                <span className="font-medium">{request.businesses?.title ?? "البيزنس اتشال"}</span>
                <span className="text-sm text-muted-foreground">
                  {statusLabel[request.status] ?? request.status}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">{request.message}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
