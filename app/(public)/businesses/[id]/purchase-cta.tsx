import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { Button } from "@/components/ui/button";

export async function PurchaseCta({
  businessId,
  sellerId,
}: {
  businessId: string;
  sellerId: string;
}) {
  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (userId === sellerId) {
    return (
      <p className="rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
        ده بيزنسك إنت. المشترين اللي عايزينه هيظهروا في الطلبات عندك.
      </p>
    );
  }

  if (!userId) {
    return (
      <div className="space-y-2 rounded-lg border p-4">
        <p className="text-sm">سجّل دخولك عشان تبعت طلب شراء.</p>
        <Button asChild>
          <Link href={`/login?next=/businesses/${businessId}/request`}>تسجيل الدخول</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-2 rounded-lg border p-4">
      <p className="text-sm text-muted-foreground">
        مفيش أي دفع على الموقع. إنت بتبعت طلب، وفريقنا بيتابع مع الطرفين.
      </p>
      <Button asChild>
        <Link href={`/businesses/${businessId}/request`}>اطلب الشراء</Link>
      </Button>
    </div>
  );
}
