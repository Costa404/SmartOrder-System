import { useAuth } from "../context/AuthContext";
import AdminDashboard from "./Admin/AdminDashboard";
import ChefDashboard from "./Chef/ChefDashboard";
import ClienteDashboard from "./Cliente/ClienteDashboard";

const Dashboard = () => {
  const { user } = useAuth();

  // Lógica de perfil
  const iscliente = user?.role === "cliente";
  const isChef = user?.role === "chef";
  const isAdmin = user?.role === "admin";

  return (
    <div className="animate-in fade-in duration-1000">
      <div className="text-center mb-16">
        <span className="text-[10px] font-medium uppercase tracking-[0.4em] text-neutral-400">
          Sessão: {user?.role || "Desconhecido"}
        </span>
        <h1 className="text-4xl font-light tracking-tight text-neutral-900 mt-4">
          Painel de {iscliente ? "Cliente" : isChef ? "Cozinha" : "Gestão"}
        </h1>
        <p className="text-neutral-500 font-light text-sm mt-4">
          Bem-vindo,
          <span className="font-medium text-neutral-900">{user?.name}</span>.
          Selecione o que deseja fazer.
        </p>
      </div>

      {iscliente && <ClienteDashboard />}
      {isChef && <ChefDashboard />}
      {isAdmin && <AdminDashboard />}
    </div>
  );
};

export default Dashboard;
