export default async function DocumentsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold">مستندات البيزنس</h1>
      <p className="text-sm text-muted-foreground">مرحلة ٣٢ هتبني الرفع هنا. رقم البيزنس: {id}</p>
    </div>
  );
}
