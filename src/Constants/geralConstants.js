export const CATEGORIAS_EMENTA = [
  { id: "todas", label: "Todos" },
  { id: "entrada", label: "Entradas" },
  { id: "prato_principal", label: "Principais" },
  { id: "sobremesa", label: "Sobremesas" },
];

export const TABS_ADMIN = {
  EMENTA: {
    id: "ementa",
    label: "Ementa Atual",
  },
  FORMULARIO: {
    id: "formulario",
    adicionar: "Adicionar Prato",
    editar: "A Editar Prato",
  },
};

export const TABS_COZINHA_BASE = [
  {
    id: "pendentes",
    label: "Novos Pedidos",
    countActiveBg: "bg-white text-neutral-900",
    countInactiveBg: "bg-amber-100 text-amber-700",
  },
  {
    id: "preparacao",
    label: "Em Confeção",
    countActiveBg: "bg-white text-neutral-900",
    countInactiveBg: "bg-neutral-900 text-white",
  },
  {
    id: "historico",
    label: "Histórico",
  },
];
