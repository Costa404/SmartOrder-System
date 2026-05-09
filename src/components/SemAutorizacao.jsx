import { Link } from "react-router-dom";
import GlassBtn from "./GlassBtn";

const SemAutorizacao = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <span className="text-6xl mb-6">🚫</span>
      <h1 className="text-3xl font-light text-neutral-900 mb-4">
        Acesso Restrito
      </h1>
      <p className="text-neutral-500 mb-8 max-w-md">
        Pedimos desculpa, mas não tem permissões para aceder a esta
        funcionalidade.
      </p>
      <Link to="/dashboard">
        <GlassBtn variant="dark">Voltar ao Dashboard</GlassBtn>
      </Link>
    </div>
  );
};

export default SemAutorizacao;
