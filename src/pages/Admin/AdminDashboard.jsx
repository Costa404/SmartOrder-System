import GlassBtn from "../../components/GlassBtn";

const AdminDashboard = () => (
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="bg-white border border-neutral-200 p-10 flex flex-col text-left shadow-sm transition-all hover:border-neutral-400">
      <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-6">
        01 — Administração
      </span>
      <h2 className="text-2xl font-light text-neutral-900 mb-4">
        Gestão de Ementa
      </h2>
      <p className="text-sm text-neutral-500 font-light mb-12 flex-1 leading-relaxed">
        Acesso exclusivo para inserir entradas, pratos principais e sobremesas
        na API central.
      </p>
      <GlassBtn
        to="/gerir-ementa"
        variant="outline"
        className="w-full !text-center flex justify-center !border-neutral-900 !text-neutral-900 hover:!bg-neutral-900 hover:!text-white transition-colors"
      >
        Aceder à Gestão
      </GlassBtn>
    </div>

    <div className="bg-white border border-neutral-200 p-10 flex flex-col text-left shadow-sm transition-all hover:border-neutral-400">
      <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-6">
        02 — Operações
      </span>
      <h2 className="text-2xl font-light text-neutral-900 mb-4">
        Monitor de Cozinha
      </h2>
      <p className="text-sm text-neutral-500 font-light mb-12 flex-1 leading-relaxed">
        Visualização de pedidos em tempo real. Gestão de estados de preparação e
        entregas.
      </p>
      <GlassBtn
        to="/cozinha"
        variant="outline"
        className="w-full !text-center flex justify-center !border-neutral-900 !text-neutral-900 hover:!bg-neutral-900 hover:!text-white transition-colors"
      >
        Aceder à Cozinha
      </GlassBtn>
    </div>

    <div className="bg-white border border-neutral-200 p-10 flex flex-col text-left shadow-sm transition-all hover:border-neutral-400">
      <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400 mb-6">
        03 — Cliente
      </span>
      <h2 className="text-2xl font-light text-neutral-900 mb-4">
        Menu Digital
      </h2>
      <p className="text-sm text-neutral-500 font-light mb-12 flex-1 leading-relaxed">
        Interface de pedido. Consulte a ementa atualizada e registe novas
        encomendas no sistema.
      </p>
      <GlassBtn
        to="/menu"
        variant="outline"
        className="w-full !text-center flex justify-center !border-neutral-900 !text-neutral-900 hover:!bg-neutral-900 hover:!text-white transition-colors"
      >
        Consultar Carta
      </GlassBtn>
    </div>
  </div>
);

export default AdminDashboard;
