import { brand } from "@/lib/brand";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center gap-4 px-6">
      <h1 className="text-3xl font-semibold">
        {brand.name} <span className="text-slate-500">{brand.nameAr}</span>
      </h1>
      <p>{brand.tagline.en}</p>
      <p className="text-sm text-slate-500">{brand.creditLine}</p>
    </main>
  );
}
