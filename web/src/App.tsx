import { NavLink, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Clients from "./pages/Clients";
import Finance from "./pages/Finance";
import Reports from "./pages/Reports";
import Documents from "./pages/Documents";
import Settings from "./pages/Settings"; // ✅ corrigido


export default function App() {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 hidden md:block border-r bg-gray-100 p-4 space-y-2">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          🚀 Empresa360
        </h1>
        <nav className="flex flex-col gap-1 text-sm">
          <NavLink to="/" className="px-3 py-2 rounded hover:bg-gray-200">Dashboard</NavLink>
          <NavLink to="/clientes" className="px-3 py-2 rounded hover:bg-gray-200">Clientes</NavLink>
          <NavLink to="/financeiro" className="px-3 py-2 rounded hover:bg-gray-200">Financeiro</NavLink>
          <NavLink to="/documentos" className="px-3 py-2 rounded hover:bg-gray-200">Documentos</NavLink>
          <NavLink to="/relatorios" className="px-3 py-2 rounded hover:bg-gray-200">Relatórios</NavLink>
          <NavLink to="/config" className="px-3 py-2 rounded hover:bg-gray-200">Configurações</NavLink>
        </nav>
      </aside>
      <main className="flex-1 p-8 bg-gray-50">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/clientes" element={<Clients />} />
          <Route path="/financeiro" element={<Finance />} />
          <Route path="/documentos" element={<Documents />} />
          <Route path="/relatorios" element={<Reports />} />
          <Route path="/config" element={<Settings />} />
        </Routes>
      </main>
    </div>
  );
}
