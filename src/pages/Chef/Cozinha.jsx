import PageTitle from "../../components/PageTitle";
import TabsNav from "../../components/TabsNav";
import ListaEmConfeccao from "./SubComponents/ListaEmConfeccao";
import ListaHistorico from "./SubComponents/ListaHistorico";
import ListaPendentes from "./SubComponents/ListaPendentes";
import { useCozinha } from "../../hooks/useCozinha";
import LoadingSpinner from "../../components/LoadingSpinner";
import { TABS_COZINHA_BASE } from "../../Constants/geralConstants";

const Cozinha = () => {
  const {
    loading,
    abaAtiva,
    setAbaAtiva,
    pendentes,
    emConfeccao,
    historico,
    atualizarEstado,
  } = useCozinha();

  const tabsCozinha = TABS_COZINHA_BASE.map((tab) => {
    let countValue = 0;
    if (tab.id === "pendentes") countValue = pendentes.length;
    if (tab.id === "preparacao") countValue = emConfeccao.length;
    if (tab.id === "historico") countValue = historico.length;

    return {
      ...tab,
      count: countValue,
    };
  });
  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="animate-in fade-in duration-1000">
      <PageTitle title="Monitor de Cozinha" subtitle="Operações" />

      <TabsNav
        tabs={tabsCozinha}
        activeTab={abaAtiva}
        onTabChange={setAbaAtiva}
      />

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
