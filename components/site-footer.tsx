import Link from "next/link";
import { brand } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="border-t bg-surface">
      <div className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-10 sm:px-6 md:grid-cols-[1.3fr_1fr]">
        <div className="space-y-2">
          <p className="text-base font-semibold text-ink">{brand.nameAr}</p>
          <p className="max-w-sm text-sm leading-6 text-muted-foreground">{brand.tagline.ar}</p>
        </div>
        <nav className="flex flex-wrap items-start gap-x-6 gap-y-2 text-sm text-muted-foreground md:justify-end">
          <Link href="/businesses" className="hover:text-foreground">
            الفرص
          </Link>
          <Link href="/register" className="hover:text-foreground">
            سجّل بيزنسك
          </Link>
          <Link href="/requests" className="hover:text-foreground">
            طلباتي
          </Link>
          <Link href="/login" className="hover:text-foreground">
            دخول
          </Link>
        </nav>
      </div>
      <div className="border-t px-4 py-4 text-center text-xs text-muted-foreground">
        {brand.creditLine}
      </div>
    </footer>
  );
}
