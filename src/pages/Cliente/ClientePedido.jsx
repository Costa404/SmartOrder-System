import PageTitle from "../../components/PageTitle";
import TabsNav from "../../components/TabsNav";
import ListaPedidos from "./ListaPedido";
import LoadingSpinner from "../../components/LoadingSpinner";
import { useClientePedidos } from "../../hooks/useCientePedido";

const ClientePedido = () => {
  const { loading, abaAtiva, setAbaAtiva, pedidosAtivos, pedidosHistorico } =
    useClientePedidos();

  if (loading) {
    return <LoadingSpinner />;
  }

  const tabsCliente = [
    {
      id: "ativos",
      label: "Pedidos em Curso",
      count: pedidosAtivos.length,
      countActiveBg: "bg-white text-neutral-900",
      countInactiveBg: "bg-neutral-900 text-white",
    },
    {
      id: "historico",
      label: "Histórico",
      count: pedidosHistorico.length,
      countActiveBg: "bg-white text-neutral-900",
      countInactiveBg: "bg-neutral-200 text-neutral-700",
    },
  ];

  return (
    <div className="animate-in fade-in duration-1000">
      <PageTitle title="Os Meus Pedidos" subtitle="Acompanhamento" />

      <TabsNav
        tabs={tabsCliente}
        activeTab={abaAtiva}
        onTabChange={setAbaAtiva}
      />

      {abaAtiva === "ativos" && (
        <ListaPedidos
          pedidos={pedidosAtivos}
          mensagemVazia="Não tem nenhum pedido em preparação de momento."
        />
      )}

      {abaAtiva === "historico" && (
        <ListaPedidos
          pedidos={pedidosHistorico}
          mensagemVazia="Ainda não tem pedidos finalizados."
        />
      )}
    </div>
  );
};

export default ClientePedido;
