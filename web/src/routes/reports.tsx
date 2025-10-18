import { useEffect, useState } from 'react'

export default function Reports() {
  const [data, setData] = useState<Record<string, {income:number;expense:number}>>({})
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  useEffect(() => {
    (async () => {
      const url = new URL('/functions/v1/reports/cashflow', window.location.origin)
      if (from) url.searchParams.set('from', from)
      if (to) url.searchParams.set('to', to)
      const res = await fetch(url, { headers: { 'Authorization': `Bearer ${(window as any).supabaseToken ?? ''}` } }).catch(() => null)
      // OBS: Em produção, use o supabase client com auth (ou proxie no backend).
      if (!res) return
      const json = await res.json()
      setData(json)
    })()
  }, [from, to])

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <div className="flex flex-col"><label>De</label><input type="date" className="input" value={from} onChange={e => setFrom(e.target.value)} /></div>
        <div className="flex flex-col"><label>Até</label><input type="date" className="input" value={to} onChange={e => setTo(e.target.value)} /></div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(data).map(([day, v]) => (
          <div key={day} className="card flex items-center justify-between">
            <div className="font-medium">{day}</div>
            <div className="text-sm">Receita: R$ {v.income.toFixed(2)}</div>
            <div className="text-sm">Despesa: R$ {v.expense.toFixed(2)}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
