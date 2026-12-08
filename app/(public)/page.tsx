import Link from "next/link";
import { brand } from "@/lib/brand";
import { listPublishedBusinesses } from "@/lib/queries/businesses";
import { BusinessCard } from "@/components/business-card";
import { Button } from "@/components/ui/button";

const steps = [
  {
    title: "البايع يجهّز ملفه",
    body: "بيانات البيزنس، أرقامه، ووثائقه: السجل التجاري والبطاقة الضريبية والسجلات المالية.",
  },
  {
    title: "فريقنا يراجع",
    body: "بنراجع المستندات وبنقيّم السعر مقابل الربح. البيزنس ما بيتنشرش غير بعد الموافقة.",
  },
  {
    title: "المشتري يبعت طلب",
    body: "بيتصفح ويحفظ ويبعت طلب شراء برسالة وميزانية. مفيش دفع على الموقع، وفريقنا بيكمّل مع الطرفين.",
  },
];

export default async function Home() {
  const { rows, total } = await listPublishedBusinesses({ page: 1 });
  const latest = rows.slice(0, 3);

  return (
    <div className="space-y-16 py-10">
      <section className="space-y-5">
        <p className="inline-flex items-center rounded-full border px-3 py-1 text-xs text-muted-foreground">
          بيع وشراء بيزنس في مصر · بعد مراجعة
        </p>
        <h1 className="max-w-2xl text-4xl font-semibold leading-tight text-ink">
          بيزنس جاهز يتباع، وملف مراجَع تقدر تثق فيه
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
          {brand.tagline.ar}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link href="/businesses">اتفرج على {total} بيزنس معروض</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/register">سجّل بيزنسك للبيع</Link>
          </Button>
        </div>
      </section>

      {latest.length > 0 ? (
        <section className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-2xl font-semibold">آخر البيزنسات المعروضة</h2>
            <Link href="/businesses" className="text-sm underline">
              كل الفرص
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {latest.map((business) => (
              <BusinessCard key={business.id} business={business} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="space-y-6">
        <h2 className="text-2xl font-semibold">بتشتغل إزاي</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="space-y-2 rounded-lg border p-5">
              <span className="inline-flex size-8 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {index + 1}
              </span>
              <h3 className="font-medium">{step.title}</h3>
              <p className="text-sm leading-6 text-muted-foreground">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border bg-muted/40 p-6">
        <h2 className="text-lg font-semibold">مفيش دفع أونلاين، وده مقصود</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          بيع بيزنس مش زي شراء منتج. الطلب بيتسجل، فريقنا بيراجع، وبعدها بيتواصل مع البايع والمشتري
          مباشرة. المستندات الحساسة ما بتظهرش للمشتري، والتقييم من فريقنا مش من البايع.
        </p>
      </section>
    </div>
  );
}
