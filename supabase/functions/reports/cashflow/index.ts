import { serve } from "https://deno.land/std@0.216.0/http/server.ts";
import { sb } from "../../_shared/client.ts";

serve(async (req) => {
  try {
    const s = sb(req);
    const url = new URL(req.url);
    const from = url.searchParams.get('from');
    const to = url.searchParams.get('to');

    // Simples agregação no client (poderia ser uma RPC SQL)
    let q = s.from('entries').select('date,type,amount,status');
    if (from) q = q.gte('date', from);
    if (to) q = q.lte('date', to);
    const { data, error } = await q;
    if (error) throw error;

    const out: Record<string, {income:number;expense:number}> = {};
    for (const r of data ?? []) {
      if (r.status === 'canceled') continue;
      const key = String(r.date);
      out[key] = out[key] || { income: 0, expense: 0 };
      if (r.type === 'income') out[key].income += Number(r.amount);
      else out[key].expense += Number(r.amount);
    }
    return new Response(JSON.stringify(out), { headers: { "Content-Type": "application/json" } });
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e) }), { status: 400 });
  }
});
