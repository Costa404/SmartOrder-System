import { useState, useEffect, useCallback } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export const useClientePedidos = () => {
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [abaAtiva, setAbaAtiva] = useState("ativos");
  const { user } = useAuth();

  const carregarPedidos = useCallback(async () => {
    // 1. Verificação de segurança
    if (!user?.id) return;

    try {
      const response = await api.get("/encomendas");

      // 2. Filtrar
      const minhas = response.data.filter(
        (enc) => String(enc.clienteId) === String(user.id),
      );

      // 3. Ordenar
      minhas.sort((a, b) => new Date(b.dataPedido) - new Date(a.dataPedido));

      setPedidos(minhas);
    } catch (error) {
      console.error("Erro ao carregar pedidos:", error);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    const init = async () => {
      await carregarPedidos();
    };
    init();

    const intervalo = setInterval(carregarPedidos, 5000);
    return () => clearInterval(intervalo);
  }, [carregarPedidos]);

  const pedidosAtivos = pedidos.filter(
    (p) => p.status === "pendente" || p.status === "em_confecao",
  );

  const pedidosHistorico = pedidos.filter(
    (p) => p.status === "pronto" || p.status === "entregue",
  );

  return {
    loading,
    abaAtiva,
    setAbaAtiva,
    pedidosAtivos,
    pedidosHistorico,
  };
};
