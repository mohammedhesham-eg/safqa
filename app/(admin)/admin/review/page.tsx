import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";
import { GOVERNORATE_LABELS } from "@/lib/constants";

export default async function ReviewQueue() {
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

  const { data: pending, error } = await supabase
    .from("businesses")
    .select("id, title, governorate, asking_price_egp, created_at")
    .eq("status", "pending")
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">طابور المراجعة</h1>

      {pending.length === 0 ? (
        <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
          مفيش حاجة مستنية المراجعة.
        </p>
      ) : (
        <ul className="divide-y rounded-lg border">
          {pending.map((business) => (
            <li key={business.id} className="flex items-center justify-between px-4 py-3">
              <div>
                <p className="font-medium">{business.title}</p>
                <p className="text-sm text-muted-foreground">
                  {GOVERNORATE_LABELS[business.governorate] ?? business.governorate} ·{" "}
                  {business.asking_price_egp.toLocaleString("en-US")} جنيه
                </p>
              </div>
              <Button asChild variant="outline" size="sm">
                <Link href={`/admin/review/${business.id}`}>افتح</Link>
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
