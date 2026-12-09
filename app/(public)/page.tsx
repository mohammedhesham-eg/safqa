import Link from "next/link";
import { brand } from "@/lib/brand";
import { listPublishedBusinesses } from "@/lib/queries/businesses";
import { BusinessCard } from "@/components/business-card";
import { Button } from "@/components/ui/button";
import { INDUSTRIES, INDUSTRY_LABELS } from "@/lib/constants";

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

const trust = [
  { title: "مراجعة مستندات", body: "السجل التجاري والبطاقة الضريبية والسجلات المالية قبل العرض." },
  { title: "تقييم مستقل", body: "بنقارن سعر البيع بالربح السنوي، ونعلّم البيزنس لو غالي أو لقطة." },
  { title: "مفيش دفع أونلاين", body: "الطلب بيتسجل على الموقع، والاتفاق والتسليم بره الموقع." },
  { title: "بيانات محمية", body: "المستندات الحساسة بتتخزن في مكان خاص ومش بتظهر للمشتري." },
];

const faq = [
  {
    q: "مين اللي بيراجع البيزنس؟",
    a: "فريق صفقة بيراجع بيانات البيزنس والمستندات والأرقام قبل ما العرض ينشر. البيزنس اللي مايتوافقش عليه ما بيظهرش في الفرص.",
  },
  {
    q: "المشتري بيشوف المستندات؟",
    a: "لا. المستندات بترفع للبايع وبتتراجع من فريقنا، ومش بتظهر للمشتري. اللي بيظهر هو وصف البيزنس والأرقام والسعر.",
  },
  {
    q: "فيه دفع أو عمولة على الموقع؟",
    a: "مفيش دفع أونلاين على الموقع خالص. المشتري بيبعت طلب شراء بميزانية ورسالة، وبعدها فريقنا بيكمّل مع الطرفين.",
  },
  {
    q: "أعرف حالة بيزنسي إزاي؟",
    a: "من لوحتك: كل بيزنس ليه حالة (مسودة، مستني المراجعة، ظاهر للمشتريين، أو مرفوض بالسبب)، وبتقدر ترفع مستنداته من نفس المكان.",
  },
];

function countLabel(total: number) {
  if (total === 0) return "مفيش فرص معروضة دلوقتي";
  if (total === 1) return "فرصة واحدة معروضة";
  if (total === 2) return "فرصتين معروضين";
  if (total <= 10) return `${total} فرص معروضة`;
  return `${total} فرصة معروضة`;
}

export default async function Home() {
  const { rows, total } = await listPublishedBusinesses({ page: 1 });
  const featured = rows[0];
  const latest = rows.slice(0, 3);

  return (
    <div className="space-y-20 py-8 sm:py-12">
      <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="inline-flex items-center rounded-full border bg-surface px-3 py-1 text-xs text-muted-foreground">
            بيع وشراء بيزنس في مصر · بعد مراجعة
          </p>
          <h1 className="max-w-xl text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            بيزنس جاهز يتباع، وملف مراجَع تقدر تثق فيه
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground">
            {brand.tagline.ar}
          </p>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground">
            السعر والأرباح والمستندات بتتراجع من فريقنا قبل النشر، والمشتري بيشوف اللي يخص القرار بس.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/businesses">اتفرج على الفرص</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/register">سجّل بيزنسك للبيع</Link>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">
            {countLabel(total)} · مفيش دفع أونلاين على الموقع
          </p>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            {featured ? "أحدث فرصة معروضة" : "الفرص"}
          </p>
          {featured ? (
            <BusinessCard business={featured} />
          ) : (
            <div className="rounded-lg border border-dashed p-10 text-center text-sm text-muted-foreground">
              لسه مفيش بيزنس معروض. أول بيزنس معتمد بيظهر هنا.
            </div>
          )}
          <Link href="/businesses" className="inline-block text-sm underline">
            شوف كل الفرص
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {trust.map((item) => (
          <div key={item.title} className="rounded-lg border p-5">
            <h2 className="text-sm font-semibold text-ink">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.body}</p>
          </div>
        ))}
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold">دوّر بمجال البيزنس</h2>
          <Link href="/businesses" className="text-sm underline">
            كل الفرص
          </Link>
        </div>
        <div className="flex flex-wrap gap-2">
          {INDUSTRIES.map((industry) => (
            <Link
              key={industry}
              href={`/businesses?industry=${encodeURIComponent(industry)}`}
              className="rounded-full border px-4 py-2 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              {INDUSTRY_LABELS[industry] ?? industry}
            </Link>
          ))}
        </div>
      </section>

      {latest.length > 1 ? (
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

      <section className="rounded-lg border bg-warm/60 p-6">
        <h2 className="text-lg font-semibold">مفيش دفع أونلاين، وده مقصود</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          بيع بيزنس مش زي شراء منتج. الطلب بيتسجل، فريقنا بيراجع، وبعدها بيتواصل مع البايع والمشتري
          مباشرة. المستندات الحساسة ما بتظهرش للمشتري، والتقييم من فريقنا مش من البايع.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">أسئلة بتتكرر</h2>
        <div className="divide-y rounded-lg border">
          {faq.map((item) => (
            <details key={item.q} className="group p-5" open={item === faq[0]}>
              <summary className="cursor-pointer list-none font-medium marker:content-none">
                {item.q}
              </summary>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="rounded-lg border bg-surface p-8 text-center">
        <h2 className="text-xl font-semibold text-ink">عندك بيزنس عايز تبيعه؟</h2>
        <p className="mx-auto mt-2 max-w-lg text-sm leading-7 text-muted-foreground">
          سجّل حساب بايع، ارفع بيانات البيزنس ومستنداته، وفريقنا هيراجع ويقولك الخطوة اللي بعدها.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Button asChild size="lg">
            <Link href="/register">ابدأ من هنا</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/businesses">شوف الفرص الأول</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
