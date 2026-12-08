"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import { GOVERNORATES, GOVERNORATE_LABELS, INDUSTRIES, INDUSTRY_LABELS } from "@/lib/constants";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function FilterBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const setParam = useCallback(
    (key: string, value: string) => {
      const next = new URLSearchParams(searchParams.toString());

      if (value) {
        next.set(key, value);
      } else {
        next.delete(key);
      }

      next.delete("page");
      router.push(`/businesses?${next.toString()}`);
    },
    [router, searchParams]
  );

  const value = (key: string) => searchParams.get(key) ?? "";

  return (
    <div className="grid gap-3 rounded-lg border p-4 sm:grid-cols-2 lg:grid-cols-3">
      <Input
        placeholder="دوّر بالعنوان"
        defaultValue={value("q")}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            setParam("q", event.currentTarget.value.trim());
          }
        }}
      />

      <select
        className="h-9 rounded-md border bg-transparent px-3 text-sm"
        value={value("industry")}
        onChange={(event) => setParam("industry", event.target.value)}
      >
        <option value="">كل المجالات</option>
        {INDUSTRIES.map((item) => (
          <option key={item} value={item}>{INDUSTRY_LABELS[item] ?? item}</option>
        ))}
      </select>

      <select
        className="h-9 rounded-md border bg-transparent px-3 text-sm"
        value={value("governorate")}
        onChange={(event) => setParam("governorate", event.target.value)}
      >
        <option value="">كل المحافظات</option>
        {GOVERNORATES.map((item) => (
          <option key={item} value={item}>{GOVERNORATE_LABELS[item] ?? item}</option>
        ))}
      </select>

      <select
        className="h-9 rounded-md border bg-transparent px-3 text-sm"
        value={value("saleType")}
        onChange={(event) => setParam("saleType", event.target.value)}
      >
        <option value="">بيع كامل أو جزء</option>
        <option value="full">بيع كامل</option>
        <option value="partial">بيع جزء</option>
      </select>

      <Input
        type="number"
        placeholder="أقل سعر (جنيه)"
        defaultValue={value("min")}
        onBlur={(event) => setParam("min", event.target.value)}
      />

      <Input
        type="number"
        placeholder="أعلى سعر (جنيه)"
        defaultValue={value("max")}
        onBlur={(event) => setParam("max", event.target.value)}
      />

      <select
        className="h-9 rounded-md border bg-transparent px-3 text-sm"
        value={value("sort") || "newest"}
        onChange={(event) => setParam("sort", event.target.value)}
      >
        <option value="newest">الأحدث الأول</option>
        <option value="price_asc">السعر: من الأقل</option>
        <option value="price_desc">السعر: من الأعلى</option>
      </select>

      <Button variant="ghost" onClick={() => router.push("/businesses")}>
        امسح الكل
      </Button>
    </div>
  );
}
