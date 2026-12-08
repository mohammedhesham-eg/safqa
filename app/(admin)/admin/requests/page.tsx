import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { RequestStatusForm } from "./status-form";

const statusLabel: Record<string, string> = {
  new: "جديد",
  contacted: "اتواصلنا",
  closed: "اتقفل",
  rejected: "مش ماشي",
};

export default async function AdminRequests() {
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

  const { data: requests, error } = await supabase
    .from("purchase_requests")
    .select("id, status, message, contact_phone, budget_egp, created_at, buyer_id, businesses(title)")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    throw new Error(error.message);
  }

  const rows = requests ?? [];
  const buyerIds = [...new Set(rows.map((row) => row.buyer_id))];

  // purchase_requests.buyer_id points at auth.users, not at profiles, so the
  // buyer details are fetched separately instead of embedded.
  const { data: buyers } = buyerIds.length
    ? await supabase.from("profiles").select("id, full_name, email").in("id", buyerIds)
    : { data: [] as { id: string; full_name: string | null; email: string | null }[] };

  const buyerById = new Map((buyers ?? []).map((buyer) => [buyer.id, buyer]));

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">طلبات الشراء</h1>

      {rows.length === 0 ? (
        <p className="rounded-lg border border-dashed p-10 text-center text-muted-foreground">
          مفيش طلبات لسه.
        </p>
      ) : (
        <ul className="space-y-3">
          {rows.map((request) => {
            const buyer = buyerById.get(request.buyer_id);
            return (
              <li key={request.id} className="space-y-2 rounded-lg border p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium">{request.businesses?.title ?? "البيزنس اتشال"}</p>
                  <span className="text-sm text-muted-foreground">
                    {statusLabel[request.status] ?? request.status}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {buyer?.full_name ?? "مشتري"} · {buyer?.email ?? "-"} · {request.contact_phone ?? "-"}
                  {request.budget_egp
                    ? ` · ميزانية ${request.budget_egp.toLocaleString("en-US")} جنيه`
                    : ""}
                </p>
                <p className="text-sm">{request.message}</p>
                <RequestStatusForm requestId={request.id} status={request.status} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
