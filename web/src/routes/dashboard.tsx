import { useEntries } from '@/hooks/useEntries'

function computeKpis(rows: any[]) {
  const ok = rows.filter(r => r.status !== 'canceled')
  const income = ok.filter(r => r.type === 'income').reduce((s, r) => s + Number(r.amount), 0)
  const expense = ok.filter(r => r.type === 'expense').reduce((s, r) => s + Number(r.amount), 0)
  const balance = income - expense
  const tickets = ok.filter(r => r.type === 'income')
  const avgTicket = tickets.length ? income / tickets.length : 0
  return { income, expense, balance, avgTicket }
}

export default function Dashboard() {
  const { rows } = useEntries({})

  const k = computeKpis(rows)
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div className="card"><h3 className="font-medium">Receita</h3><p className="text-2xl font-semibold">R$ {k.income.toFixed(2)}</p></div>
      <div className="card"><h3 className="font-medium">Despesa</h3><p className="text-2xl font-semibold">R$ {k.expense.toFixed(2)}</p></div>
      <div className="card"><h3 className="font-medium">Saldo</h3><p className="text-2xl font-semibold">R$ {k.balance.toFixed(2)}</p></div>
      <div className="card"><h3 className="font-medium">Ticket Médio</h3><p className="text-2xl font-semibold">R$ {k.avgTicket.toFixed(2)}</p></div>
    </div>
  )
}
