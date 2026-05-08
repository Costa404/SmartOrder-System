import { useState, useEffect } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import GlassBtn from "../../components/GlassBtn";
import PageTitle from "../../components/PageTitle";

const Menu = () => {
  const { user } = useAuth();
  const [menuItems, setMenuItems] = useState([]);
  const [carrinho, setCarrinho] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  // NOVO ESTADO: Controla se o pedido está a ser enviado
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const carregarMenu = async () => {
      try {
        const response = await api.get("/menu");
        setMenuItems(response.data);
      } catch (error) {
        setErro("Erro ao carregar a ementa.");
      } finally {
        setLoading(false);
      }
    };
    carregarMenu();
  }, []);

  const adicionarAoCarrinho = (item) => {
    setCarrinho((prev) => {
      const existe = prev.find((i) => i.id === item.id);
      if (existe) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantidade: i.quantidade + 1 } : i,
        );
      }
      return [...prev, { ...item, quantidade: 1 }];
    });
    setSucesso("");
  };

  const removerDoCarrinho = (itemId) => {
    setCarrinho((prev) => {
      const existe = prev.find((i) => i.id === itemId);
      if (existe?.quantidade === 1) {
        return prev.filter((i) => i.id !== itemId);
      }
      return prev.map((i) =>
        i.id === itemId ? { ...i, quantidade: i.quantidade - 1 } : i,
      );
    });
  };

  const totalPedido = carrinho.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0,
  );

  const enviarPedido = async () => {
    // Se o carrinho estiver vazio ou já estiver a enviar, bloqueia a ação
    if (carrinho.length === 0 || isSubmitting) return;

    // Ativa o estado de loading do botão
    setIsSubmitting(true);
    setErro("");

    const novaEncomenda = {
      id: String(Date.now()),
      clienteId: user.id,
      clienteNome: user?.name || "Cliente VIP",
      items: carrinho.map((c) => ({
        menuId: c.id,
        nome: c.nome,
        quantidade: c.quantidade,
      })),
      total: totalPedido,
      status: "pendente",
      dataPedido: new Date().toISOString(),
    };

    try {
      await api.post("/encomendas", novaEncomenda);
      setSucesso("Pedido enviado com sucesso!");
      setCarrinho([]);
    } catch (error) {
      setErro("Erro ao enviar o pedido.");
    } finally {
      // Desativa o loading do botão, independentemente de dar erro ou sucesso
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-16 text-center text-neutral-400 uppercase tracking-widest text-xs">
        A carregar a ementa...
      </div>
    );
  }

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
                <h3 className="text-base font-medium text-neutral-900 transition-colors group-hover:text-neutral-600">
                  {item.nome}
                </h3>
                <p className="text-sm font-light text-neutral-500 mt-2 leading-relaxed">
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
                  className="!px-3 !py-1 !rounded-full text-lg leading-none !border-neutral-300 hover:!border-neutral-900"
                  title="Adicionar"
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

      {erro && <p className="text-red-500 text-sm mb-8 mt-4">{erro}</p>}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-20 items-start mt-12">
        <div className="lg:col-span-7 xl:col-span-8">
          {renderCategoria("entrada", "Entradas")}
          {renderCategoria("prato_principal", "Pratos Principais")}
          {renderCategoria("sobremesa", "Sobremesas")}
        </div>

        <div className="lg:col-span-5 xl:col-span-4 sticky top-24">
          <div className="bg-white border border-neutral-200/80 p-8 xl:p-10 shadow-xl shadow-neutral-200/30">
            <h3 className="text-xs uppercase tracking-[0.3em] font-semibold text-neutral-400 mb-8">
              O Seu Pedido
            </h3>

            {carrinho.length === 0 ? (
              <div className="py-8 text-center border border-dashed border-neutral-200">
                <p className="text-xs text-neutral-400 font-light italic">
                  Ainda não selecionou nenhum prato.
                </p>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                <ul className="space-y-4 mb-6 border-b border-neutral-100 pb-8">
                  {carrinho.map((item, index) => (
                    <li
                      key={index}
                      className="grid grid-cols-[auto_1fr_auto] gap-4 items-center text-sm"
                    >
                      <div className="flex items-center justify-between w-[76px] border border-neutral-200 rounded-full px-2 py-1 bg-neutral-50/50">
                        <button
                          onClick={() => removerDoCarrinho(item.id)}
                          className="text-neutral-400 hover:text-neutral-900 w-5 h-5 flex items-center justify-center transition-colors"
                          disabled={isSubmitting} // Desativa o - se estiver a enviar
                        >
                          -
                        </button>
                        <span className="font-medium text-neutral-900 text-xs">
                          {item.quantidade}
                        </span>
                        <button
                          onClick={() => adicionarAoCarrinho(item)}
                          className="text-neutral-400 hover:text-neutral-900 w-5 h-5 flex items-center justify-center transition-colors"
                          disabled={isSubmitting} // Desativa o + se estiver a enviar
                        >
                          +
                        </button>
                      </div>
                      <span className="text-neutral-600 font-light truncate pl-1">
                        {item.nome}
                      </span>
                      <span className="text-neutral-900 font-medium text-right min-w-[55px]">
                        {(item.preco * item.quantidade).toFixed(2)} €
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between items-center mb-10">
                  <span className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                    Total a pagar
                  </span>
                  <span className="text-xl font-light text-neutral-900">
                    {totalPedido.toFixed(2)} €
                  </span>
                </div>

                {/* BOTÃO COM LOADING E DESATIVAÇÃO */}
                <GlassBtn
                  onClick={enviarPedido}
                  variant="dark"
                  disabled={isSubmitting} // Passa o disabled para o componente
                  className={`w-full flex justify-center py-4 transition-all ${
                    isSubmitting
                      ? "opacity-70 cursor-not-allowed pointer-events-none"
                      : ""
                  }`}
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      A processar...
                    </span>
                  ) : (
                    "Confirmar Pedido"
                  )}
                </GlassBtn>
              </div>
            )}

            {sucesso && (
              <div className="mt-6 p-4 bg-green-50 border border-green-100 text-center animate-in fade-in duration-500">
                <p className="text-[10px] uppercase tracking-widest font-bold text-green-800">
                  {sucesso}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
