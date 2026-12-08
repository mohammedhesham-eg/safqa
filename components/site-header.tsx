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
        <nav className="flex items-center gap-1">
          {links.map((link) => (
            <Button key={link.href} asChild variant="ghost" size="sm">
              <Link href={link.href}>{link.label}</Link>
            </Button>
          ))}
        </nav>
      </div>
    </header>
  );
}
