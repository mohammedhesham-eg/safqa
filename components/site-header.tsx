import Link from "next/link";
import { brand } from "@/lib/brand";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/businesses", label: "الفرص" },
  { href: "/favorites", label: "المفضلة" },
  { href: "/dashboard", label: "لوحتي" },
];

export function SiteHeader() {
  return (
    <header className="border-b bg-background">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4">
        <Link href="/" className="font-semibold text-ink">
          {brand.nameAr}
        </Link>
        <nav className="flex items-center gap-2">
          {links.map((link, index) => (
            <span key={link.href} className="flex items-center gap-2">
              {index > 0 ? (
                <span aria-hidden className="text-muted-foreground/40">·</span>
              ) : null}
              <Button asChild variant="ghost" size="sm" className="px-3">
                <Link href={link.href}>{link.label}</Link>
              </Button>
            </span>
          ))}
        </nav>
      </div>
    </header>
  );
}
