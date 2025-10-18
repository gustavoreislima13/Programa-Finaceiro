import { serve } from "https://deno.land/std@0.216.0/http/server.ts";
import { sb } from "../../_shared/client.ts";

function toCSV(rows: Record<string, unknown>[]) {
  if (!rows.length) return "";
  const headers = Object.keys(rows[0]);
  const esc = (v: unknown) => typeof v === 'string' && (v.includes(',') || v.includes('"') || v.includes('\n'))
    ? `"${(v as string).replaceAll('"', '""')}"` : String(v ?? '');
  const lines = [headers.join(',')];
  for (const r of rows) lines.push(headers.map(h => esc(r[h])).join(','));
  return lines.join('\n');
}

serve(async (req) => {
  try {
    const s = sb(req);
    const { q, tag } = await req.json();

    let query = s.from('clients').select('id,name,email,phone,tax_id,tags,created_at');
    if (q) query = query.ilike('name', `%${q}%`);
    if (tag) query = query.contains('tags', [tag]);

    const { data, error } = await query;
    if (error) throw error;

    const csv = toCSV((data ?? []).map((d: any) => ({
      id: d.id,
      nome: d.name,
      email: d.email,
      telefone: d.phone,
      documento: d.tax_id,
      tags: (d.tags ?? []).join(';'),
      criado_em: d.created_at,
    })));

    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="clients_${Date.now()}.csv"`
      }
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 400 });
  }
});
