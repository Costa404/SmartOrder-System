import { useState } from "react";
import TabsNav from "../../../components/TabsNav";
import { CATEGORIAS_EMENTA } from "../../../Constants/geralConstants";

const ListaEmenta = ({ listaEmenta, iniciarEdicao, isLoading }) => {
  const [abaFiltro, setAbaFiltro] = useState("todas");

  const tabsFiltroEmenta = CATEGORIAS_EMENTA.map((cat) => ({
    ...cat,
    count:
      cat.id === "todas"
        ? listaEmenta.length
        : listaEmenta.filter((p) => p.categoria === cat.id).length,
  }));

  const pratosExibidos =
    abaFiltro === "todas"
      ? listaEmenta
      : listaEmenta.filter((p) => p.categoria === abaFiltro);

  return (
    <div
      className={`relative animate-in fade-in duration-500 ${isLoading ? "opacity-60 pointer-events-none" : ""}`}
    >
      <div className="mb-8">
        <TabsNav
          tabs={tabsFiltroEmenta}
          activeTab={abaFiltro}
          onTabChange={setAbaFiltro}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {isLoading ? (
          <div className="col-span-full p-20 text-center text-[10px] uppercase tracking-[0.3em] font-bold text-neutral-400 animate-pulse">
            A carregar ementa...
          </div>
        ) : pratosExibidos.length === 0 ? (
          <div className="p-20 border border-dashed border-neutral-200 text-center col-span-full bg-neutral-50/50 text-xs text-neutral-400 italic uppercase tracking-widest">
            Nenhum prato encontrado nesta categoria.
          </div>
        ) : (
          pratosExibidos.map((prato) => (
            <div
              key={prato.id}
              className="group p-6 border border-neutral-200/80 bg-white shadow-sm flex flex-col justify-between h-full"
            >
              {/* Conteúdo do prato */}
              <div>
                <div className="flex justify-between items-start mb-4">
                  <p className="text-[9px] font-bold text-neutral-400 uppercase tracking-[0.2em]">
                    {prato.categoria.replace("_", " ")}
                  </p>
                  <span className="font-medium text-neutral-900 bg-neutral-50 border border-neutral-200 px-2 py-1 text-xs rounded">
                    {Number(prato.preco).toFixed(2)} €
                  </span>
                </div>
                <h4 className="text-lg font-medium text-neutral-900 mb-2 leading-tight">
                  {prato.nome}
                </h4>
                <p className="text-sm font-light text-neutral-500 line-clamp-3 leading-relaxed">
                  {prato.descricao}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-neutral-100 flex justify-end">
                <button
                  disabled={isLoading}
                  onClick={() => iniciarEdicao(prato)}
                  className="text-[10px] uppercase tracking-widest font-bold text-neutral-400 hover:text-neutral-900 transition-colors flex items-center gap-2"
                >
                  <span className="w-4 h-[1px] bg-neutral-200"></span>
                  {isLoading ? "Aguarde..." : "Editar Prato"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ListaEmenta;
