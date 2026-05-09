import GlassBtn from "../../../components/GlassBtn";
import CabecalhoPedido from "./CabecalhoPedido";
import ItensPedido from "../../../components/ItensPedido";
import MensagemVazia from "../../../components/MensagemVazia";

const ListaEmConfeccao = ({ pedidos, onAtualizar }) => {
  if (pedidos.length === 0)
    return <MensagemVazia texto="Não há pratos a ser confeccionados." />;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
      {pedidos.map((pedido) => (
        <div key={pedido.id} className="bg-white border-2 p-8 flex flex-col">
          <CabecalhoPedido
            pedido={pedido}
            badgeTexto="Em confeção"
            badgeCor="bg-neutral-900 text-white"
          />

          <ItensPedido items={pedido.items} />

          <GlassBtn
            onClick={() => onAtualizar(pedido.id, "pronto")}
            variant="dark"
            className="mt-auto w-full"
            onceOnly
          >
            Marcar como Pronto
          </GlassBtn>
        </div>
      ))}
    </div>
  );
};

export default ListaEmConfeccao;
