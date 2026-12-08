import { createClient } from "@/lib/supabase/server";

export async function Gallery({ businessId, title }: { businessId: string; title: string }) {
  const supabase = await createClient();

  const { data: photos } = await supabase
    .from("business_photos")
    .select("id, storage_path")
    .eq("business_id", businessId)
    .order("created_at", { ascending: true });

  if (!photos || photos.length === 0) {
    return null;
  }

  const urls = photos.map((photo) => ({
    id: photo.id,
    url: supabase.storage.from("business-photos").getPublicUrl(photo.storage_path).data.publicUrl,
  }));

  return (
    <section className="grid gap-3 sm:grid-cols-2">
      {urls.map((photo, index) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={photo.id}
          src={photo.url}
          alt={`صورة ${index + 1} لـ ${title}`}
          className="aspect-[4/3] w-full rounded-lg object-cover"
        />
      ))}
    </section>
  );
}
