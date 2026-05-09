import GlassBtn from "../../../components/GlassBtn";
import CabecalhoPedido from "./CabecalhoPedido";
import ItensPedido from "../../../components/ItensPedido";
import MensagemVazia from "../../../components/MensagemVazia";

const ListaPendentes = ({ pedidos, onAtualizar }) => {
  if (pedidos.length === 0)
    return <MensagemVazia texto="Não há novos pedidos em espera." />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {pedidos.map((pedido) => (
        <div key={pedido.id} className="bg-white border p-8 flex flex-col">
          <CabecalhoPedido
            pedido={pedido}
            badgeTexto="Novo"
            badgeCor="bg-amber-50 text-amber-700 border-amber-100"
          />

          <ItensPedido items={pedido.items} />

          <GlassBtn
            onClick={() => onAtualizar(pedido.id, "em_confecao")}
            variant="outline"
            className="mt-auto w-full"
            onceOnly
          >
            Iniciar Preparação
          </GlassBtn>
        </div>
      ))}
    </div>
  );
};

export default ListaPendentes;
