import { useState } from "react";
import api from "../../services/api";
import GlassBtn from "../../components/GlassBtn";

const Gestor = () => {
  const [formData, setFormData] = useState({
    nome: "",
    descricao: "",
    preco: "",
    categoria: "entrada", // valor por defeito
  });
  const [mensagem, setMensagem] = useState({ texto: "", tipo: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Uso do POST para inserir na API[cite: 1]
      await api.post("/menu", {
        ...formData,
        preco: parseFloat(formData.preco), // Garante que o preço vai como número
      });

      setMensagem({
        texto: "Item adicionado à ementa com sucesso.",
        tipo: "sucesso",
      });
      // Limpa o formulário após inserir
      setFormData({ nome: "", descricao: "", preco: "", categoria: "entrada" });

      setTimeout(() => setMensagem({ texto: "", tipo: "" }), 3000);
    } catch (error) {
      setMensagem({ texto: "Erro ao adicionar item.", tipo: "erro" });
    }
  };

  return (
    <div className="animate-in fade-in duration-1000">
      <header className="mb-12 border-b border-neutral-200/60 pb-8">
        <span className="text-[9px] font-medium uppercase tracking-[0.4em] text-neutral-400">
          Administração
        </span>
        <h1 className="text-4xl font-light tracking-tight text-neutral-900 mt-4">
          Gestão de Ementa
        </h1>
      </header>

      <div className="max-w-2xl bg-white p-10 border border-neutral-200/80 shadow-xl shadow-neutral-200/30">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
                Nome do Prato
              </label>
              <input
                type="text"
                required
                value={formData.nome}
                onChange={(e) =>
                  setFormData({ ...formData, nome: e.target.value })
                }
                className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
                Preço (€)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.preco}
                onChange={(e) =>
                  setFormData({ ...formData, preco: e.target.value })
                }
                className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
              Categoria
            </label>
            <select
              value={formData.categoria}
              onChange={(e) =>
                setFormData({ ...formData, categoria: e.target.value })
              }
              className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors cursor-pointer"
            >
              <option value="entrada">Entrada</option>
              <option value="prato_principal">Prato Principal</option>
              <option value="sobremesa">Sobremesa</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
              Descrição (Menu)
            </label>
            <textarea
              rows="3"
              required
              value={formData.descricao}
              onChange={(e) =>
                setFormData({ ...formData, descricao: e.target.value })
              }
              className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 focus:outline-none focus:border-neutral-900 transition-colors resize-none"
            ></textarea>
          </div>

          <div className="pt-6 flex items-center justify-between">
            <GlassBtn type="submit" variant="dark">
              Adicionar à Carta
            </GlassBtn>

            {mensagem.texto && (
              <span
                className={`text-xs font-medium tracking-wide ${mensagem.tipo === "sucesso" ? "text-green-600" : "text-red-600"}`}
              >
                {mensagem.texto}
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default Gestor;
