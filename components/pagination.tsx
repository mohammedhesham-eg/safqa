"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";

export function Pagination({ page, pageCount }: { page: number; pageCount: number }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  if (pageCount <= 1) {
    return null;
  }

  const go = (target: number) => {
    const next = new URLSearchParams(searchParams.toString());
    next.set("page", String(target));
    router.push(`/businesses?${next.toString()}`);
  };

  return (
    <div className="flex items-center justify-center gap-3">
      <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => go(page - 1)}>
        السابق
      </Button>
      <span className="text-sm text-muted-foreground">
        صفحة {page} من {pageCount}
      </span>
      <Button
        variant="outline"
        size="sm"
        disabled={page >= pageCount}
        onClick={() => go(page + 1)}
      >
        التالي
      </Button>
    </div>
  );
}
