"use client";

import { useActionState, useState } from "react";
import { saveBusinessAction } from "@/lib/actions/business";
import type { ActionState } from "@/lib/actions/types";
import {
  GOVERNORATES,
  GOVERNORATE_LABELS,
  INDUSTRIES,
  INDUSTRY_LABELS,
} from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const initialState: ActionState = {};

export default function NewBusinessPage() {
  const [state, formAction, pending] = useActionState(saveBusinessAction, initialState);
  const [saleType, setSaleType] = useState("full");

  const fieldError = (name: string) => state.fieldErrors?.[name]?.[0];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">اعرض بيزنسك</h1>

      <form action={formAction} className="space-y-8">
        <section className="space-y-4">
          <h2 className="text-lg font-medium">البيزنس</h2>

          <div className="space-y-2">
            <Label htmlFor="title">العنوان</Label>
            <Input id="title" name="title" required />
            {fieldError("title") ? <p className="text-sm text-destructive">{fieldError("title")}</p> : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="industry">المجال</Label>
              <select id="industry" name="industry" className="h-9 w-full rounded-md border bg-transparent px-3 text-sm">
                {INDUSTRIES.map((item) => (
                  <option key={item} value={item}>{INDUSTRY_LABELS[item] ?? item}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="governorate">المحافظة</Label>
              <select id="governorate" name="governorate" className="h-9 w-full rounded-md border bg-transparent px-3 text-sm">
                {GOVERNORATES.map((item) => (
                  <option key={item} value={item}>{GOVERNORATE_LABELS[item] ?? item}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="city">المدينة أو المنطقة</Label>
            <Input id="city" name="city" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">الوصف</Label>
            <Textarea id="description" name="description" rows={6} required />
            {fieldError("description") ? <p className="text-sm text-destructive">{fieldError("description")}</p> : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="established_year">سنة التأسيس</Label>
              <Input id="established_year" name="established_year" type="number" defaultValue={2015} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="employees">عدد الموظفين</Label>
              <Input id="employees" name="employees" type="number" defaultValue={1} />
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">الأرقام</h2>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="asking_price_egp">السعر المطلوب (جنيه)</Label>
              <Input id="asking_price_egp" name="asking_price_egp" type="number" required />
              {fieldError("asking_price_egp") ? <p className="text-sm text-destructive">{fieldError("asking_price_egp")}</p> : null}
            </div>
            <div className="space-y-2">
              <Label htmlFor="monthly_revenue_egp">إيراد الشهر (جنيه)</Label>
              <Input id="monthly_revenue_egp" name="monthly_revenue_egp" type="number" defaultValue={0} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="monthly_profit_egp">ربح الشهر (جنيه)</Label>
              <Input id="monthly_profit_egp" name="monthly_profit_egp" type="number" defaultValue={0} />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="sale_type">نوع البيع</Label>
            <select
              id="sale_type"
              name="sale_type"
              value={saleType}
              onChange={(event) => setSaleType(event.target.value)}
              className="h-9 w-full rounded-md border bg-transparent px-3 text-sm"
            >
              <option value="full">بيع كامل</option>
              <option value="partial">بيع جزء (حصة)</option>
            </select>
          </div>

          {saleType === "partial" ? (
            <div className="space-y-2">
              <Label htmlFor="share_percent">نسبة البيع</Label>
              <Input id="share_percent" name="share_percent" type="number" min={1} max={100} defaultValue={20} />
              {fieldError("share_percent") ? <p className="text-sm text-destructive">{fieldError("share_percent")}</p> : null}
            </div>
          ) : null}

          <div className="space-y-2">
            <Label htmlFor="assets_included">الأصول اللي بتتبيع مع البيزنس</Label>
            <Textarea id="assets_included" name="assets_included" rows={3} placeholder="معدات، بضاعة، تراخيص، عربيات" />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-medium">اللينكات</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label htmlFor="facebook">فيسبوك</Label>
              <Input id="facebook" name="facebook" type="url" placeholder="https://facebook.com/..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="instagram">إنستجرام</Label>
              <Input id="instagram" name="instagram" type="url" placeholder="https://instagram.com/..." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="website">موقع</Label>
              <Input id="website" name="website" type="url" placeholder="https://" />
            </div>
          </div>
        </section>

        {state.error ? <p className="text-sm text-destructive">{state.error}</p> : null}

        <Button type="submit" disabled={pending}>
          {pending ? "بيتحفظ..." : "احفظ وضيف المستندات"}
        </Button>
      </form>
    </div>
  );
}
