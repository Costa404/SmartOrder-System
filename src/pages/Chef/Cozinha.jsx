import { useState, useEffect, useCallback } from "react";
import api from "../../services/api";

import PageTitle from "../../components/PageTitle";
import TabsNav from "../../components/TabsNav"; // <-- Importar o novo componente
import ListaEmConfeccao from "./SubComponents/ListaEmConfeccao";
import ListaHistorico from "./SubComponents/ListaHistorico";
import ListaPendentes from "./SubComponents/ListaPendentes";

const Cozinha = () => {
  const [encomendas, setEncomendas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [abaAtiva, setAbaAtiva] = useState("pendentes");

  const carregarEncomendas = useCallback(async () => {
    try {
      const res = await api.get("/encomendas");
      setEncomendas(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    carregarEncomendas();
    const i = setInterval(carregarEncomendas, 5000);
    return () => clearInterval(i);
  }, [carregarEncomendas]);

  const atualizarEstado = async (id, status) => {
    await api.patch(`/encomendas/${id}`, { status });
    carregarEncomendas();
  };

  const pendentes = encomendas.filter((e) => e.status === "pendente");
  const emConfeccao = encomendas.filter((e) => e.status === "em_confeccao");
  const historico = encomendas.filter((e) =>
    ["pronto", "entregue"].includes(e.status),
  );

  // --- CONFIGURAÇÃO DAS ABAS DA COZINHA ---
  const tabsCozinha = [
    {
      id: "pendentes",
      label: "Novos Pedidos",
      count: pendentes.length,
      countActiveBg: "bg-white text-neutral-900",
      countInactiveBg: "bg-amber-100 text-amber-700",
    },
    {
      id: "preparacao",
      label: "Em Confeção",
      count: emConfeccao.length,
      countActiveBg: "bg-white text-neutral-900",
      countInactiveBg: "bg-neutral-900 text-white",
    },
    {
      id: "historico",
      label: "Histórico",
      count: 0,
    },
  ];

  if (loading) {
    return (
      <div className="p-16 text-center text-neutral-400 uppercase tracking-widest text-xs">
        A carregar...
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-1000">
      <PageTitle title="Monitor de Cozinha" subtitle="Operações" />

      {/* --- USO DO COMPONENTE REUTILIZÁVEL --- */}
      <TabsNav
        tabs={tabsCozinha}
        activeTab={abaAtiva}
        onTabChange={setAbaAtiva}
      />

      {/* --- CONTEÚDO DAS ABAS --- */}
      {abaAtiva === "pendentes" && (
        <ListaPendentes pedidos={pendentes} onAtualizar={atualizarEstado} />
      )}

      {abaAtiva === "preparacao" && (
        <ListaEmConfeccao pedidos={emConfeccao} onAtualizar={atualizarEstado} />
      )}

      {abaAtiva === "historico" && <ListaHistorico pedidos={historico} />}
    </div>
  );
};

export default Cozinha;
