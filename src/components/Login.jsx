import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import GlassBtn from "./GlassBtn";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");

  // NOVO ESTADO: Para controlar o envio do formulário
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    if (isSubmitting) return; // Proteção extra: ignora cliques se já estiver a processar

    setErro("");
    setIsSubmitting(true); // Ativa o loading

    try {
      const response = await api.get(`/users?username=${username}`);

      if (response.data.length > 0 && response.data[0].password === password) {
        const utilizadorEncontrado = response.data[0];
        login(utilizadorEncontrado);
        navigate("/dashboard");
      } else {
        setErro("Credenciais inválidas. Tente novamente.");
        setIsSubmitting(false); // Só desativa se falhar, para permitir nova tentativa
      }
    } catch (error) {
      setErro("Erro de ligação ao servidor. " + error.message);
      setIsSubmitting(false); // Desativa em caso de erro de rede
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-md bg-white p-10 md:p-14 border border-neutral-200/80 shadow-2xl shadow-neutral-200/50">
        <div className="text-center mb-10">
          <div className="w-2 h-2 bg-neutral-900 rounded-full mx-auto mb-6" />
          <h1 className="text-3xl font-light tracking-tight text-neutral-900 mb-2">
            Acesso Reservado
          </h1>
          <p className="text-neutral-500 font-light text-sm tracking-widest uppercase">
            SmartOrder System
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-8">
          {erro && (
            <p className="text-red-500 text-xs text-center font-medium animate-in fade-in slide-in-from-top-1">
              {erro}
            </p>
          )}

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
              Utilizador
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={isSubmitting} // Bloqueia o input enquanto carrega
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
              disabled={isSubmitting} // Bloqueia o input enquanto carrega
              className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 font-light focus:outline-none focus:border-neutral-900 transition-colors disabled:opacity-50"
            />
          </div>

          <div className="pt-4">
            <GlassBtn
              type="submit"
              variant="dark"
              className="w-full flex justify-center items-center"
              disabled={isSubmitting} // Desativa o botão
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
                  A autenticar...
                </span>
              ) : (
                "Entrar"
              )}
            </GlassBtn>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
