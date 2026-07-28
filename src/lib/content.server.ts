import { supabaseAdmin } from "@/integrations/supabase/client.server";
import { defaultContent, type SiteContent } from "./content-types";

const ROW_ID = "v1";
const BUCKET = "portfolio";
const SIGNED_URL_TTL = 60 * 60 * 24 * 365 * 10;

export async function readContent(): Promise<SiteContent> {
  const { data, error } = await supabaseAdmin
    .from("site_content")
    .select("data")
    .eq("id", ROW_ID)
    .maybeSingle();

  if (error) throw error;
  if (!data) return defaultContent;
  return data.data as unknown as SiteContent;
}

export async function writeContent(content: SiteContent): Promise<void> {
  const { error } = await supabaseAdmin.from("site_content").upsert(
    {
      id: ROW_ID,
      data: content as never,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "id" },
  );
  if (error) throw error;
}

export async function uploadImage(
  base64: string,
  contentType: string,
  fileName: string,
): Promise<string> {
  const binary = Uint8Array.from(atob(base64), (c) => c.charCodeAt(0));
  const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, "_");
  const path = `uploads/${Date.now()}-${safeName}`;

  const { error } = await supabaseAdmin.storage
    .from(BUCKET)
    .upload(path, binary, { contentType, upsert: true });
  if (error) throw error;

  const { data, error: signError } = await supabaseAdmin.storage
    .from(BUCKET)
    .createSignedUrl(path, SIGNED_URL_TTL);
  if (signError) throw signError;

  return data.signedUrl;
}
