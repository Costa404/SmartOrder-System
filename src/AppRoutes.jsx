import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

// Importação das Páginas e Layout
import MainLayout from "./layouts/MainLayout";
import Login from "./components/Login";
import Dashboard from "./pages/Dashboard";
import Gestor from "./pages/Admin/Gestor";

import Menu from "./pages/Cliente/Menu";

import Fallback from "./components/Fallback";
import ClientePedido from "./pages/Cliente/ClientePedido";
import Cozinha from "./pages/Chef/Cozinha";

/**
 * Componente intermédio para proteger as rotas.
 * Verifica se existe utilizador e se ele tem o cargo (role) adequado.
 */
const RotaProtegida = ({ children, rolesPermitidos }) => {
  const { user } = useAuth();

  // Se não estiver autenticado, recambiado para o login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Se a rota exigir um cargo específico e o utilizador não o tiver, volta ao dashboard
  if (rolesPermitidos && !rolesPermitidos.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  // Se passar nas verificações, renderiza a página normalmente
  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Rota Pública (Livre de acesso) */}
      <Route path="/login" element={<Login />} />

      {/* Rotas Privadas (Exigem Autenticação e usam o MainLayout) */}
      <Route
        path="/"
        element={
          <RotaProtegida>
            <MainLayout />
          </RotaProtegida>
        }
      >
        {/* Redireciona a entrada na raiz direto para o dashboard */}
        <Route index element={<Navigate to="/dashboard" replace />} />

        {/* Dashboard geral, disponível para todos os utilizadores autenticados */}
        <Route path="dashboard" element={<Dashboard />} />

        {/* --- ROTAS RESTRITAS POR CARGO --- */}

        <Route
          path="gestor"
          element={
            <RotaProtegida rolesPermitidos={["gestor"]}>
              <Gestor />
            </RotaProtegida>
          }
        />

        <Route
          path="cozinha"
          element={
            <RotaProtegida rolesPermitidos={["cozinha", "gestor"]}>
              <Cozinha />
            </RotaProtegida>
          }
        />

        <Route
          path="menu"
          element={
            <RotaProtegida rolesPermitidos={["consumidor", "gestor"]}>
              <Menu />
            </RotaProtegida>
          }
        />
        <Route path="/meus-pedidos" element={<ClientePedido />} />
      </Route>

      <Route path="*" element={<Fallback />} />
    </Routes>
  );
};

export default AppRoutes;
