import { Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Login from "./pages/Auth/Login";
import Dashboard from "./pages/Dashboard";
import Menu from "./pages/Cliente/Menu";
import Fallback from "./components/Fallback";
import ClientePedido from "./pages/Cliente/ClientePedido";
import Cozinha from "./pages/Chef/Cozinha";
import Registo from "./pages/Auth/Registo";
import GerirEmenta from "./pages/Admin/GerirEmenta";
import AuthGuard from "./pages/Auth/AuthGuard";
import SemAutorizacao from "./components/SemAutorizacao";

const AppRoutes = () => {
  return (
    <Routes>
      {/* --- ROTAS PÚBLICAS --- */}
      <Route path="/login" element={<Login />} />
      <Route path="/registo" element={<Registo />} />

      {/* --- GRUPO PRIVADO GERAL */}
      <Route element={<AuthGuard />}>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="sem-autorizacao" element={<SemAutorizacao />} />

          {/* --- SUB-GRUPO: APENAS ADMIN  --- */}
          <Route element={<AuthGuard rolesPermitidos={["admin"]} />}>
            <Route path="gerir-ementa" element={<GerirEmenta />} />
          </Route>

          {/* --- SUB-GRUPO: CHEF OU ADMIN  --- */}
          <Route element={<AuthGuard rolesPermitidos={["chef", "admin"]} />}>
            <Route path="cozinha" element={<Cozinha />} />
          </Route>

          {/* --- SUB-GRUPO: CLIENTE OU ADMIN  --- */}
          <Route element={<AuthGuard rolesPermitidos={["cliente", "admin"]} />}>
            <Route path="menu" element={<Menu />} />
            <Route path="cliente-pedido" element={<ClientePedido />} />
          </Route>
        </Route>
      </Route>

      {/* ROTA PARA CAMINHOS INEXISTENTES */}
      <Route path="*" element={<Fallback />} />
    </Routes>
  );
};

export default AppRoutes;
