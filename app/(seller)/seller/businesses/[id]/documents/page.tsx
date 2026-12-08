import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DocumentUpload } from "./document-upload";
import { PhotoUpload } from "./photo-upload";
import { SubmitButton } from "../submit-button";
import { BusinessPhoto } from "@/components/business-photo";

const kinds = [
  { value: "commercial_register", label: "السجل التجاري" },
  { value: "tax_card", label: "البطاقة الضريبية" },
  { value: "financials", label: "السجلات المالية" },
  { value: "other", label: "مستند تاني" },
];

export default async function DocumentsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const supabase = await createClient();
  const { data: claimsData } = await supabase.auth.getClaims();
  const userId = claimsData?.claims?.sub;

  if (!userId) {
    redirect("/login");
  }

  const { data: business } = await supabase
    .from("businesses")
    .select("id, title, status")
    .eq("id", id)
    .eq("seller_id", userId)
    .maybeSingle();

  if (!business) {
    notFound();
  }

  const { data: documents } = await supabase
    .from("business_documents")
    .select("id, kind, file_name, created_at")
    .eq("business_id", id)
    .order("created_at", { ascending: false });

  const { data: photos } = await supabase
    .from("business_photos")
    .select("id, storage_path")
    .eq("business_id", id)
    .order("position", { ascending: true });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">مستندات: {business.title}</h1>
      <p className="text-sm text-muted-foreground">
        الملفات دي خاصة. انت وفريق المراجعة بس اللي يقدروا يفتحوها.
      </p>

      {kinds.map((kind) => (
        <section key={kind.value} className="space-y-2 rounded-lg border p-4">
          <h2 className="font-medium">{kind.label}</h2>
          <ul className="text-sm text-muted-foreground">
            {documents
              ?.filter((document) => document.kind === kind.value)
              .map((document) => (
                <li key={document.id}>{document.file_name}</li>
              ))}
          </ul>
          <DocumentUpload businessId={business.id} kind={kind.value} />
        </section>
      ))}

      <section className="space-y-3 rounded-lg border p-4">
        <h2 className="font-medium">صور البيزنس</h2>
        <p className="text-sm text-muted-foreground">الصور دي هي اللي المشتري بيشوفها.</p>
        {photos && photos.length > 0 ? (
          <div className="grid gap-3 sm:grid-cols-3">
            {photos.map((photo) => (
              <BusinessPhoto
                key={photo.id}
                path={photo.storage_path}
                alt={business.title}
                className="h-40 w-full rounded-md border object-cover"
              />
            ))}
          </div>
        ) : null}
        <PhotoUpload businessId={business.id} />
      </section>

      <SubmitButton businessId={business.id} />
    </div>
  );
}
