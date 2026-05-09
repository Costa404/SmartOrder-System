import GlassBtn from "../../../components/GlassBtn";

const FormularioEmenta = ({
  formData,
  handleChange,
  submeterFormulario,
  isLoading,
  mensagem,
  idEmEdicao,
  cancelarEdicao,
  apagarPrato,
}) => {
  return (
    <div className="max-w-3xl mx-auto animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-white p-10 border border-neutral-200/80 shadow-xl shadow-neutral-200/30">
        <div className="mb-8 flex justify-between items-center border-b border-neutral-100 pb-4">
          <h2
            className={`text-lg font-medium tracking-tight ${idEmEdicao ? "text-amber-600" : "text-neutral-900"}`}
          >
            {idEmEdicao
              ? `A editar: ${formData.nome}`
              : "Criar Novo Prato para a Carta"}
          </h2>

          {idEmEdicao && (
            <button
              type="button"
              onClick={cancelarEdicao}
              className="text-[10px] uppercase tracking-widest font-semibold text-neutral-400 hover:text-red-500 transition-colors"
            >
              Cancelar Edição
            </button>
          )}
        </div>

        <form onSubmit={submeterFormulario} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
                Nome do Prato
              </label>
              <input
                name="nome"
                type="text"
                required
                value={formData.nome}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 focus:outline-none focus:border-neutral-900"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
                Preço (€)
              </label>
              <input
                name="preco"
                type="number"
                step="0.01"
                required
                value={formData.preco}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 focus:outline-none focus:border-neutral-900"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-[0.2em] font-semibold text-neutral-400">
              Categoria
            </label>
            <select
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 focus:outline-none focus:border-neutral-900 cursor-pointer"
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
              name="descricao"
              rows="3"
              required
              value={formData.descricao}
              onChange={handleChange}
              className="w-full bg-transparent border-b border-neutral-300 py-2 text-neutral-900 focus:outline-none focus:border-neutral-900 resize-none"
            ></textarea>
          </div>

          <div className="pt-6 flex items-center justify-between">
            <GlassBtn
              type="submit"
              variant="dark"
              disabled={isLoading}
              className="w-[200px]"
            >
              {/* Só mostra "A processar..." se o isLoading for verdadeiro E NÃO houver um idEmEdicao (ou seja, no POST) */}
              {isLoading && !idEmEdicao
                ? "A processar..."
                : idEmEdicao
                  ? "Guardar"
                  : "Adicionar à Carta"}
            </GlassBtn>

            {mensagem.texto && (
              <span
                className={`text-xs font-medium tracking-wide ${mensagem.tipo === "sucesso" ? "text-green-600" : "text-red-600"}`}
              >
                {mensagem.texto}
              </span>
            )}
            {idEmEdicao && (
              <GlassBtn
                type="button"
                variant="outline"
                disabled={isLoading}
                onClick={() => apagarPrato(idEmEdicao)}
                className="w-[200px] border-red-300 text-red-400 hover:border-red-600 hover:text-red-600"
              >
                {/* Só mostra "A remover..." se o isLoading for verdadeiro E houver um idEmEdicao */}
                {isLoading ? "A remover..." : "Apagar Prato"}
              </GlassBtn>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default FormularioEmenta;
