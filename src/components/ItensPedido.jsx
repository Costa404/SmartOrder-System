const ItensPedido = ({ items }) => (
  <div className="flex-1 space-y-4 mb-10">
    <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 border-b border-neutral-100 pb-2">
      Comanda
    </p>
    {items?.map((item, idx) => (
      <div key={idx} className="flex justify-between text-sm">
        <span className="text-neutral-900 font-medium">
          {item.quantidade}x {item.nome}
        </span>
      </div>
    ))}
  </div>
);

export default ItensPedido;
