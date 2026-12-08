import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminUsers() {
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

  const { data: users, error } = await supabase
    .from("profiles")
    .select("id, full_name, email, role, country, created_at")
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  const rows = users ?? [];

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">المستخدمين</h1>
      <div className="overflow-x-auto rounded-lg border">
        <table className="w-full text-sm">
          <thead className="bg-muted/50 text-start">
            <tr>
              <th className="px-4 py-2 font-medium">الاسم</th>
              <th className="px-4 py-2 font-medium">الإيميل</th>
              <th className="px-4 py-2 font-medium">الدور</th>
              <th className="px-4 py-2 font-medium">البلد</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {rows.map((user) => (
              <tr key={user.id}>
                <td className="px-4 py-2">{user.full_name ?? "-"}</td>
                <td className="px-4 py-2">{user.email ?? "-"}</td>
                <td className="px-4 py-2">{user.role}</td>
                <td className="px-4 py-2">{user.country ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
