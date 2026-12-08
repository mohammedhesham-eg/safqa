import { createClient } from "@/lib/supabase/server";

export async function GET() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();

  return Response.json({
    ok: !error,
    user: data?.claims?.sub ?? null,
  });
}
