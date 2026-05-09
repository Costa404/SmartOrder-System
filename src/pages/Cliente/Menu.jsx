import { useMenu } from "../../hooks/useMenu";
import GlassBtn from "../../components/GlassBtn";
import PageTitle from "../../components/PageTitle";
import LoadingSpinner from "../../components/LoadingSpinner";

const Menu = () => {
  const {
    menuItems,
    carrinho,
    loading,
    erro,
    sucesso,
    isSubmitting,
    totalPedido,
    adicionarAoCarrinho,
    removerDoCarrinho,
    enviarPedido,
  } = useMenu();

  if (loading) return <LoadingSpinner />;

  const renderCategoria = (categoriaTag, titulo) => {
    const itens = menuItems.filter((item) => item.categoria === categoriaTag);
    if (itens.length === 0) return null;

    return (
      <div className="mb-16">
        <h2 className="text-2xl font-light text-neutral-900 mb-8 border-b border-neutral-200/60 pb-4">
          {titulo}
        </h2>
        <div className="space-y-8">
          {itens.map((item) => (
            <div
              key={item.id}
              className="flex justify-between items-start group"
            >
              <div className="flex-1 pr-8">
                <h3 className="text-base font-medium text-neutral-900">
                  {item.nome}
                </h3>
                <p className="text-sm font-light text-neutral-500 mt-2">
                  {item.descricao}
                </p>
              </div>
              <div className="flex items-center gap-6 mt-1">
                <span className="text-sm font-medium text-neutral-900">
                  {Number(item.preco).toFixed(2)} €
                </span>
                <GlassBtn
                  onClick={() => adicionarAoCarrinho(item)}
                  variant="outline"
                  className="!px-3 !py-1 !rounded-full text-lg"
                >
                  +
                </GlassBtn>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="animate-in fade-in duration-1000 relative">
      <PageTitle title="Menu Digital" subtitle="Restaurante" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12">
        {/* Lado Esquerdo: Ementa */}
        <div className="lg:col-span-7 xl:col-span-8">
          {renderCategoria("entrada", "Entradas")}
          {renderCategoria("prato_principal", "Pratos Principais")}
          {renderCategoria("sobremesa", "Sobremesas")}
        </div>

        {/* Lado Direito: Carrinho */}
        <div className="lg:col-span-5 xl:col-span-4 sticky top-24">
          <div className="bg-white border border-neutral-200/80 p-8 shadow-xl">
            <h3 className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-8">
              O Seu Pedido
            </h3>

            {carrinho.length === 0 ? (
              <p className="py-8 text-center text-xs text-neutral-400 italic border border-dashed">
                Ainda não selecionou nenhum prato.
              </p>
            ) : (
              <div className="space-y-6">
                <ul className="space-y-4 border-b pb-8">
                  {carrinho.map((item) => (
                    <li
                      key={item.id}
                      className="grid grid-cols-[auto_1fr_auto] gap-4 items-center text-sm"
                    >
                      <div className="flex items-center justify-between w-[76px] border rounded-full px-2 py-1 bg-neutral-50/50">
                        <button
                          onClick={() => removerDoCarrinho(item.id)}
                          disabled={isSubmitting}
                        >
                          -
                        </button>
                        <span className="font-medium">{item.quantidade}</span>
                        <button
                          onClick={() => adicionarAoCarrinho(item)}
                          disabled={isSubmitting}
                        >
                          +
                        </button>
                      </div>
                      <span className="truncate">{item.nome}</span>
                      <span className="font-medium">
                        {(item.preco * item.quantidade).toFixed(2)} €
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between items-center mb-10">
                  <span className="text-xs font-bold uppercase">Total</span>
                  <span className="text-xl font-light">
                    {totalPedido.toFixed(2)} €
                  </span>
                </div>

                <GlassBtn
                  onClick={enviarPedido}
                  variant="dark"
                  disabled={isSubmitting}
                  className="w-full flex justify-center py-4"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <LoadingSpinner className="h-4 w-4 text-white" />A
                      processar...
                    </span>
                  ) : (
                    "Confirmar Pedido"
                  )}
                </GlassBtn>
              </div>
            )}

            {sucesso && (
              <p className="mt-4 text-green-600 text-center text-xs font-bold uppercase tracking-widest">
                {sucesso}
              </p>
            )}
            {erro && (
              <p className="mt-4 text-red-500 text-center text-xs">{erro}</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
