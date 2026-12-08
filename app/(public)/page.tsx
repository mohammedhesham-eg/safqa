import { brand } from "@/lib/brand";

export default function Home() {
  return (
    <div className="flex flex-col items-start gap-4 py-12">
      <h1 className="text-3xl font-semibold text-ink">
        {brand.nameAr}
        <span className="ms-2 text-lg font-normal text-muted-foreground">{brand.name}</span>
      </h1>
      <p className="max-w-xl text-lg leading-relaxed">{brand.tagline.ar}</p>
      <p className="text-sm text-muted-foreground" dir="ltr">
        {brand.tagline.en}
      </p>
    </div>
  );
}
