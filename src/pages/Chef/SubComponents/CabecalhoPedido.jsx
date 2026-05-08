const CabecalhoPedido = ({ pedido, badgeTexto, badgeCor }) => (
  <div className="flex justify-between items-start mb-8">
    <div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">
        Ref. #{pedido.id}
      </span>
      <p className="text-lg font-medium text-neutral-900 mt-1">
        {pedido.clienteNome}
      </p>
    </div>
    <span
      className={`text-[9px] uppercase tracking-widest font-bold px-3 py-1 border ${badgeCor}`}
    >
      {badgeTexto}
    </span>
  </div>
);

export default CabecalhoPedido;
