import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export function useClients(params: { q?: string; tags?: string[]; page?: number; pageSize?: number }) {
  const { q, tags, page = 1, pageSize = 20 } = params
  const [data, setData] = useState<any[]>([])
  const [count, setCount] = useState(0)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    let alive = true
    ;(async () => {
      setLoading(true)
      let query = supabase.from('clients').select('*', { count: 'exact' }).order('created_at', { ascending: false })
      if (q) query = query.ilike('name', `%${q}%`)
      if (tags?.length) query = query.contains('tags', tags)
      const from = (page - 1) * pageSize
      const to = from + pageSize - 1
      const { data, count, error } = await query.range(from, to)
      if (!alive) return
      if (error) throw error
      setData(data ?? [])
      setCount(count ?? 0)
      setLoading(false)
    })().catch(() => setLoading(false))
    return () => { alive = false }
  }, [q, JSON.stringify(tags), page, pageSize])

  return { data, count, loading }
}
