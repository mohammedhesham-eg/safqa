import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminHome() {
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

  const [pending, approved, requests, users] = await Promise.all([
    supabase.from("businesses").select("id", { count: "exact", head: true }).eq("status", "pending"),
    supabase.from("businesses").select("id", { count: "exact", head: true }).eq("status", "approved"),
    supabase.from("purchase_requests").select("id", { count: "exact", head: true }).eq("status", "new"),
    supabase.from("profiles").select("id", { count: "exact", head: true }),
  ]);

  const cards = [
    { label: "مستنية المراجعة", value: pending.count ?? 0, href: "/admin/review" },
    { label: "بيزنسات منشورة", value: approved.count ?? 0, href: "/admin/businesses" },
    { label: "طلبات جديدة", value: requests.count ?? 0, href: "/admin/requests" },
    { label: "مستخدمين", value: users.count ?? 0, href: "/admin/users" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">لوحة الأدمن</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-lg border p-4 hover:border-foreground/30"
          >
            <p className="text-sm text-muted-foreground">{card.label}</p>
            <p className="text-3xl font-semibold">{card.value}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
