import { brand } from "@/lib/brand";

export function SiteFooter() {
  return (
    <footer className="border-t px-4 py-6 text-center text-sm text-muted-foreground">
      {brand.creditLine}
    </footer>
  );
}
