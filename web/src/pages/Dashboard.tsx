export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Dashboard</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-gray-500 text-sm">Receita</h3>
          <p className="text-2xl font-bold text-green-600">R$ 12.450,00</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-gray-500 text-sm">Despesas</h3>
          <p className="text-2xl font-bold text-red-600">R$ 5.980,00</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-gray-500 text-sm">Saldo</h3>
          <p className="text-2xl font-bold text-blue-600">R$ 6.470,00</p>
        </div>
        <div className="p-4 bg-white rounded shadow">
          <h3 className="text-gray-500 text-sm">Ticket Médio</h3>
          <p className="text-2xl font-bold">R$ 415,00</p>
        </div>
      </div>
    </div>
  );
}
