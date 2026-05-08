import MensagemVazia from "../../components/MensagemVazia";

const ListaPedidos = ({ pedidos, mensagemVazia }) => {
  // Uso direto do teu componente partilhado!
  if (pedidos.length === 0) {
    return <MensagemVazia texto={mensagemVazia} />;
  }

  return (
    <div className="grid gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {pedidos.map((pedido, index) => {
        const estadoAtual = pedido.status || pedido.estado || "pendente";

        let badgeStyle = "bg-neutral-100 text-neutral-500 border-neutral-200";
        let badgeText = "Desconhecido";

        if (estadoAtual === "pendente") {
          badgeStyle = "bg-amber-50 text-amber-700 border-amber-200";
          badgeText = "○ Na Fila";
        } else if (estadoAtual === "em_confeccao") {
          badgeStyle =
            "bg-neutral-900 text-white border-neutral-900 animate-pulse";
          badgeText = "♨ Em Preparação";
        } else if (estadoAtual === "pronto") {
          badgeStyle = "bg-green-50 text-green-700 border-green-200";
          badgeText = "● Pronto";
        } else if (estadoAtual === "entregue") {
          badgeStyle = "bg-neutral-50 text-neutral-400 border-neutral-200";
          badgeText = "✓ Finalizado";
        }

        return (
          <div
            key={pedido.id}
            className={`p-8 border bg-white flex justify-between items-center transition-all duration-500 ${
              estadoAtual === "pronto"
                ? "border-green-400 shadow-sm"
                : "border-neutral-200 hover:border-neutral-400"
            }`}
            style={{
              animationDelay: `${index * 50}ms`,
              fillMode: "backwards",
            }}
          >
            {/* Se quisesses, até podias usar aqui o <ItensPedido items={pedido.items} /> */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-neutral-400">
                Referência #{pedido.id}
              </span>
              <h3 className="text-lg font-medium text-neutral-900">
                {pedido.items
                  ?.map((i) => `${i.quantidade}x ${i.nome}`)
                  .join(", ")}
              </h3>
              <p className="text-sm text-neutral-500">
                Total: {Number(pedido.total).toFixed(2)} €
              </p>
            </div>

            <div className="flex flex-col items-end">
              <span
                className={`px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest rounded-full border ${badgeStyle}`}
              >
                {badgeText}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ListaPedidos;
