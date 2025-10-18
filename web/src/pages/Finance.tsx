import { useState } from "react";

export default function Finance() {
  const [lancamentos] = useState([
    { id: 1, descricao: "Venda de produto", tipo: "Receita", valor: 1250 },
    { id: 2, descricao: "Compra de insumos", tipo: "Despesa", valor: 340 },
  ]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Financeiro</h2>
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3">Descrição</th>
            <th className="p-3">Tipo</th>
            <th className="p-3">Valor</th>
          </tr>
        </thead>
        <tbody>
          {lancamentos.map((l) => (
            <tr key={l.id} className="border-t">
              <td className="p-3">{l.descricao}</td>
              <td className="p-3">{l.tipo}</td>
              <td className="p-3">R$ {l.valor.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
