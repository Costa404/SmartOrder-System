import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import api from "../../services/api";
import GlassBtn from "../../components/GlassBtn";

const Registo = () => {
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("cliente");
  const [erro, setErro] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegisto = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    setErro("");
    setIsSubmitting(true);

    try {
      // 1. Verificar se o username já existe
      const verificaUser = await api.get(`/users?username=${username}`);

      if (verificaUser.data.length > 0) {
        setErro("Este nome de utilizador já está em uso.");
        setIsSubmitting(false);
        return;
      }

      const novoUser = {
        name,
        username,
        password,
        role,
      };

      const response = await api.post("/users", novoUser);

      login(response.data);
      navigate("/dashboard");
    } catch (error) {
      setErro("Erro de ligação ao servidor. " + error.message);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-6 font-sans animate-in fade-in duration-500">
      <div className="w-full max-w-md bg-white p-10 md:p-14 border border-neutral-200/80 shadow-2xl shadow-neutral-200/50 relative">
        <div className="text-center mb-10">
          <div className="w-2 h-2 bg-neutral-900 rounded-full mx-auto mb-6" />
          <h1 className="text-3xl font-light tracking-tight text-neutral-900 mb-2">
            Criar Conta
          </h1>
          <p className="text-neutral-500 font-light text-sm tracking-widest uppercase">
            SmartOrder System
          </p>
        </div>

        <form onSubmit={handleRegisto} className="space-y-6">
          {erro && (
            <p className="text-red-500 text-xs text-center font-medium animate-in fade-in slide-in-from-top-1">
              {erro}
            </p>
          )}

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
              Nome Completo
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              disabled={isSubmitting}
              className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 font-light focus:outline-none focus:border-neutral-900 transition-colors disabled:opacity-50"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
              Utilizador
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={isSubmitting}
              className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 font-light focus:outline-none focus:border-neutral-900 transition-colors disabled:opacity-50"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
              Palavra-passe
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isSubmitting}
              className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 font-light focus:outline-none focus:border-neutral-900 transition-colors disabled:opacity-50"
            />
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
              Tipo de Conta
            </label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              disabled={isSubmitting}
              className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 font-light focus:outline-none focus:border-neutral-900 transition-colors disabled:opacity-50 cursor-pointer appearance-none"
            >
              <option value="cliente">Cliente</option>
              <option value="chef">Chef de Cozinha</option>
              <option value="admin">Administrador</option>
            </select>
          </div>

          <div className="pt-6">
            <GlassBtn
              type="submit"
              variant="dark"
              className="w-full flex justify-center items-center"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-3">
                  <svg
                    className="animate-spin h-4 w-4 text-white"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  A registar...
                </span>
              ) : (
                "Registar e Entrar"
              )}
            </GlassBtn>
          </div>
        </form>

        {/* BOTÃO PARA VOLTAR AO LOGIN */}
        <div className="mt-8 text-center">
          <button
            onClick={() => navigate("/login")}
            className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400 hover:text-neutral-900 transition-colors"
          >
            Já tem conta? Entrar
          </button>
        </div>
      </div>
    </div>
  );
};

export default Registo;
