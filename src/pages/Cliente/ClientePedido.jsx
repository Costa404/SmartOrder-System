import { useEffect, useState } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import PageTitle from "../../components/PageTitle";
import TabsNav from "../../components/TabsNav"; // <-- Importar o novo componente
import ListaPedidos from "./ListaPedido";

// ==========================================
// 2. COMPONENTE PRINCIPAL (Página)
// ==========================================
const ClientePedido = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [abaAtiva, setAbaAtiva] = useState("ativos"); // "ativos" ou "historico"
  const { user } = useAuth();

  const carregarPedidos = async () => {
    if (!user?.id) return;

    try {
      const response = await api.get("/encomendas");
      const minhas = response.data.filter(
        (enc) => String(enc.clienteId) === String(user.id),
      );

      // Ordenar para mostrar os mais recentes primeiro
      minhas.sort((a, b) => new Date(b.dataPedido) - new Date(a.dataPedido));

      setPedidos(minhas);
    } catch (error) {
      console.error("Erro ao carregar pedidos:", error);
    } finally {
      // Só fazemos setLoading(false) na primeira vez para não piscar o ecrã a cada intervalo
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarPedidos(); // Carrega imediatamente

    // Atualiza a cada 5 segundos para o cliente ver o estado mudar em tempo real
    const intervalo = setInterval(carregarPedidos, 5000);
    return () => clearInterval(intervalo);
  }, [user?.id]);

  // Filtragem das abas baseada no estado ('status')
  const pedidosAtivos = pedidos.filter(
    (p) =>
      p.status === "pendente" ||
      p.status === "em_confeccao" ||
      p.estado === "pendente" ||
      p.estado === "em_confeccao",
  );

  const pedidosHistorico = pedidos.filter(
    (p) =>
      p.status === "pronto" ||
      p.status === "entregue" ||
      p.estado === "pronto" ||
      p.estado === "entregue",
  );

  if (loading) {
    return (
      <div className="p-16 text-center text-neutral-400 uppercase tracking-widest text-xs">
        A carregar os seus pedidos...
      </div>
    );
  }

  // Define as abas do cliente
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

      {/* COMPONENTE REUTILIZÁVEL INSERIDO AQUI */}
      <TabsNav
        tabs={tabsCliente}
        activeTab={abaAtiva}
        onTabChange={setAbaAtiva}
      />

      {/* --- CONTEÚDO DAS ABAS --- */}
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
