import CabecalhoPedido from "./CabecalhoPedido";
import ItensPedido from "../../../components/ItensPedido";
import MensagemVazia from "../../../components/MensagemVazia";

const ListaHistorico = ({ pedidos }) => {
  if (pedidos.length === 0)
    return <MensagemVazia texto="O histórico de hoje está vazio." />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {pedidos.map((pedido) => (
        <div key={pedido.id} className="bg-neutral-50 border p-6">
          <CabecalhoPedido
            pedido={pedido}
            badgeTexto="Finalizado"
            badgeCor="bg-green-50 text-green-700 border-green-200"
          />
          <ItensPedido items={pedido.items} />
        </div>
      ))}
    </div>
  );
};

export default ListaHistorico;
