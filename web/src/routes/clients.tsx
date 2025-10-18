import { useClients } from '@/hooks/useClients'
import DataTable from '@/app/components/DataTable/DataTable'
import { useState } from 'react'

export default function Clients() {
  const [q, setQ] = useState('')
  const { data, count, loading } = useClients({ q })

  return (
    <div className="space-y-4">
      <div className="flex items-end gap-2">
        <div className="flex flex-col">
          <label>Busca</label>
          <input className="input" value={q} onChange={e => setQ(e.target.value)} placeholder="nome do cliente" />
        </div>
      </div>
      <div className="text-sm text-gray-500">{loading ? 'Carregando...' : `${count} resultados`}</div>
      <DataTable rows={data} />
    </div>
  )
}
