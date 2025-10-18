import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

type Filters = { from?: string; to?: string; category_id?: string; client_id?: string; status?: string; type?: 'income'|'expense' }
export function useEntries(filters: Filters) {
  const [rows, setRows] = useState<any[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let alive = true
    ;(async () => {
      setLoading(true)
      let q = supabase.from('entries').select('*, client:clients(name), category:categories(name)').order('date', { ascending: false })
      const { from, to, category_id, client_id, status, type } = filters
      if (from) q = q.gte('date', from)
      if (to) q = q.lte('date', to)
      if (category_id) q = q.eq('category_id', category_id)
      if (client_id) q = q.eq('client_id', client_id)
      if (status) q = q.eq('status', status)
      if (type) q = q.eq('type', type)
      const { data, error } = await q
      if (!alive) return
      if (error) throw error
      setRows(data ?? [])
      setLoading(false)
    })().catch(() => setLoading(false))
    return () => { alive = false }
  }, [JSON.stringify(filters)])

  return { rows, loading }
}
