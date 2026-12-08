import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-semibold">الصفحة مش موجودة</h1>
      <p className="text-muted-foreground">
        البيزنس ممكن يكون اتشال، أو لسه مستني المراجعة. اللينك ممكن يكون غلط كمان.
      </p>
      <div className="flex gap-2">
        <Button asChild>
          <Link href="/businesses">اتفرج على البيزنسات</Link>
        </Button>
        <Button asChild variant="ghost">
          <Link href="/">الرئيسية</Link>
        </Button>
      </div>
    </div>
  );
}
