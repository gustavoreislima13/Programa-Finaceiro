import { useState } from "react";

export default function Clients() {
  const [clients] = useState([
    { id: 1, nome: "Carlos Almeida", email: "carlos@exemplo.com", telefone: "(11) 99887-7766" },
    { id: 2, nome: "Fernanda Costa", email: "fernanda@exemplo.com", telefone: "(21) 98877-1122" },
  ]);

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-semibold">Clientes</h2>
      <table className="w-full bg-white shadow rounded">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-3">Nome</th>
            <th className="p-3">E-mail</th>
            <th className="p-3">Telefone</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((c) => (
            <tr key={c.id} className="border-t">
              <td className="p-3">{c.nome}</td>
              <td className="p-3">{c.email}</td>
              <td className="p-3">{c.telefone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
