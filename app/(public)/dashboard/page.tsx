import Link from "next/link";
import { redirect } from "next/navigation";
import { brand } from "@/lib/brand";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";

export const metadata = { title: `لوحتي | ${brand.nameAr}` };

const statusLabel: Record<string, string> = {
  draft: "مسودة",
  pending: "مستني المراجعة",
  approved: "ظاهر للمشتريين",
  rejected: "مرفوض",
};

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    redirect("/login?next=/dashboard");
  }

  const [profileResult, businessesResult, requestsResult] = await Promise.all([
    supabase.from("profiles").select("role, full_name").eq("id", userId).maybeSingle(),
    supabase
      .from("businesses")
      .select("id, title, status")
      .eq("seller_id", userId)
      .order("created_at", { ascending: false }),
    supabase
      .from("purchase_requests")
      .select("id", { count: "exact", head: true })
      .eq("buyer_id", userId),
  ]);

  if (profileResult.data?.role === "admin") {
    redirect("/admin");
  }

  const businesses = businessesResult.data ?? [];
  const requestsCount = requestsResult.count ?? 0;
  const name = profileResult.data?.full_name;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold">لوحتي</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {name ? `${name}، ` : ""}من هنا تتابع بيزنساتك وطلباتك.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border p-5">
          <p className="text-sm text-muted-foreground">بيزنساتي</p>
          <p className="mt-1 text-2xl font-semibold">{businesses.length}</p>
          <Button asChild variant="outline" size="sm" className="mt-3">
            <Link href="/seller">افتح لوحة البايع</Link>
          </Button>
        </div>
        <div className="rounded-lg border p-5">
          <p className="text-sm text-muted-foreground">طلبات الشراء اللي بعتها</p>
          <p className="mt-1 text-2xl font-semibold">{requestsCount}</p>
          <Button asChild variant="outline" size="sm" className="mt-3">
            <Link href="/requests">شوف طلباتي</Link>
          </Button>
        </div>
        <div className="rounded-lg border p-5">
          <p className="text-sm text-muted-foreground">عندك بيزنس للبيع؟</p>
          <p className="mt-1 text-sm leading-6 text-muted-foreground">
            ارفع بياناته ومستنداته وفريقنا يراجع.
          </p>
          <Button asChild size="sm" className="mt-3">
            <Link href="/seller/businesses/new">بيزنس جديد</Link>
          </Button>
        </div>
      </div>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">آخر بيزنساتك</h2>
        {businesses.length === 0 ? (
          <p className="rounded-lg border border-dashed p-8 text-center text-sm text-muted-foreground">
            مفيش بيزنس عندك لسه. ابدأ ببيزنس جديد وفريقنا هيراجع بياناته.
          </p>
        ) : (
          <ul className="divide-y rounded-lg border">
            {businesses.map((business) => (
              <li key={business.id} className="flex items-center justify-between gap-3 px-4 py-3">
                <Link href={`/seller/businesses/${business.id}/documents`} className="font-medium">
                  {business.title}
                </Link>
                <span className="text-sm text-muted-foreground">
                  {statusLabel[business.status] ?? business.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <div className="flex flex-wrap gap-3">
        <Button asChild variant="outline">
          <Link href="/favorites">المفضلة</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/businesses">اتفرج على الفرص</Link>
        </Button>
      </div>
    </div>
  );
}
