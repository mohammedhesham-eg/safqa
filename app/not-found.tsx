import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <h1 className="text-2xl font-semibold">الصفحة مش موجودة</h1>
      <p className="text-muted-foreground">اللينك غلط أو الصفحة اتشالت.</p>
      <Button asChild>
        <Link href="/">الرجوع للرئيسية</Link>
      </Button>
    </div>
  );
}
