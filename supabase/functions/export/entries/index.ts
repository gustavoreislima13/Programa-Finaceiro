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
    const { from, to, category_id, client_id, status, type } = await req.json();

    let q = s.from('entries')
      .select(`id,date,type,amount,description,status,category:categories(name),client:clients(name)`);

    if (from) q = q.gte('date', from);
    if (to) q = q.lte('date', to);
    if (category_id) q = q.eq('category_id', category_id);
    if (client_id) q = q.eq('client_id', client_id);
    if (status) q = q.eq('status', status);
    if (type) q = q.eq('type', type);

    const { data, error } = await q;
    if (error) throw error;

    const csv = toCSV((data ?? []).map((d: any) => ({
      id: d.id,
      data: d.date,
      tipo: d.type,
      valor: d.amount,
      descricao: d.description,
      status: d.status,
      categoria: d.category?.name,
      cliente: d.client?.name,
    })));

    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="entries_${Date.now()}.csv"`
      }
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 400 });
  }
});
