import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import GlassBtn from "./GlassBtn";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    // A border-b fica aqui para ocupar 100% da largura do ecrã
    <nav className="sticky top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-neutral-200/60">
      {/* 
         Removi o px-6 daqui. 
         Agora o conteúdo da Navbar começa exatamente no mesmo pixel que o conteúdo do Dashboard.
      */}
      <div className="max-w-6xl mx-auto h-24 flex justify-between items-center">
        {/* Logótipo */}
        <div className="flex items-center gap-4">
          <div className="w-1.5 h-1.5 bg-neutral-900 rounded-full" />
          <span className="font-light uppercase tracking-[0.3em] text-sm text-neutral-900">
            Smart<span className="font-semibold">Order</span>
          </span>
        </div>

        {/* Links */}
        <div className="flex gap-2 md:gap-6 items-center">
          <GlassBtn to="/dashboard" variant="ghost">
            Dashboard
          </GlassBtn>

          {user?.role === "gestor" && (
            <GlassBtn to="/gestor" variant="ghost">
              Gestão Ementa
            </GlassBtn>
          )}
          {user?.role === "cozinha" && (
            <GlassBtn to="/cozinha" variant="ghost">
              Monitor Cozinha
            </GlassBtn>
          )}

          {user?.role === "consumidor" && (
            <>
              <GlassBtn to="/menu" variant="ghost">
                Fazer Pedido
              </GlassBtn>
              <GlassBtn to="/cliente-pedido" variant="ghost">
                Os Meus Pedidos
              </GlassBtn>
            </>
          )}

          <div className="w-px h-4 bg-neutral-300 mx-2" />

          <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-400 hidden md:block mr-2">
            {user?.name || "Convidado"}
          </span>

          <GlassBtn
            onClick={handleLogout}
            variant="ghost"
            className="!text-red-700 hover:!bg-red-50"
          >
            Sair
          </GlassBtn>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
