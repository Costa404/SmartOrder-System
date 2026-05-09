import { Navigate, Outlet } from "react-router-dom";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useAuth } from "../../context/AuthContext";

const AuthGuard = ({ rolesPermitidos }) => {
  const { user, loading } = useAuth();

  if (loading) return <LoadingSpinner />;

  if (!user) return <Navigate to="/login" replace />;

  // SE NÃO TIVER A ROLE CERTA:
  if (rolesPermitidos && !rolesPermitidos.includes(user.role)) {
    return <Navigate to="/sem-autorizacao" replace />;
  }

  return <Outlet />;
};

export default AuthGuard;
