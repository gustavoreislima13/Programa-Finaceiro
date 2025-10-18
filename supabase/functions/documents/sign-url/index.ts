import { serve } from "https://deno.land/std@0.216.0/http/server.ts";
import { sb } from "../../_shared/client.ts";

serve(async (req) => {
  try {
    const s = sb(req);
    const { path, expiresIn = 120 } = await req.json();
    const { data, error } = await s.storage.from('documents').createSignedUrl(path, expiresIn);
    if (error) throw error;
    return new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 400 });
  }
});
