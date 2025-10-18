import { useEntries } from '@/hooks/useEntries'
import DataTable from '@/app/components/DataTable/DataTable'
import { useState } from 'react'

export default function Finance() {
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const { rows, loading } = useEntries({ from, to })

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <div className="flex flex-col"><label>De</label><input type="date" className="input" value={from} onChange={e => setFrom(e.target.value)} /></div>
        <div className="flex flex-col"><label>Até</label><input type="date" className="input" value={to} onChange={e => setTo(e.target.value)} /></div>
      </div>
      <div className="text-sm text-gray-500">{loading ? 'Carregando...' : `${rows.length} lançamentos`}</div>
      <DataTable rows={rows} />
    </div>
  )
}
