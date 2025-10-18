import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Documents() {
  const [docs, setDocs] = useState<any[]>([])

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from('documents').select('*').order('created_at', { ascending: false })
      setDocs(data ?? [])
    })()
  }, [])

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Documentos</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {docs.map(d => (
          <div key={d.id} className="card">
            <div className="text-sm">{d.file_name}</div>
            <div className="text-xs text-gray-500">{d.mime_type} • {(d.size_bytes ?? 0)} bytes</div>
          </div>
        ))}
      </div>
    </div>
  )
}
