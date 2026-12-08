import { createClient } from "@/lib/supabase/server";

export async function BusinessPhoto({
  path,
  alt,
  className,
}: {
  path: string;
  alt: string;
  className?: string;
}) {
  const supabase = await createClient();
  const { data } = supabase.storage.from("business-photos").getPublicUrl(path);

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={data.publicUrl} alt={alt} className={className} />;
}
