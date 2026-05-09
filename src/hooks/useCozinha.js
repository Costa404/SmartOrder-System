import { useState, useEffect, useCallback } from "react";
import api from "../services/api";

export const useCozinha = () => {
  const [encomendas, setEncomendas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [abaAtiva, setAbaAtiva] = useState("pendentes");

  const carregarEncomendas = useCallback(async () => {
    try {
      const res = await api.get("/encomendas");
      setEncomendas(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const iniciarMonitorizacao = async () => {
      await carregarEncomendas();
    };

    iniciarMonitorizacao();

    const i = setInterval(carregarEncomendas, 5000);
    return () => clearInterval(i);
  }, [carregarEncomendas]);

  const atualizarEstado = async (id, status) => {
    await api.patch(`/encomendas/${id}`, { status });
    carregarEncomendas();
  };

  const pendentes = encomendas.filter((e) => e.status === "pendente");
  const emConfeccao = encomendas.filter((e) => e.status === "em_confecao");
  const historico = encomendas.filter((e) =>
    ["pronto", "entregue"].includes(e.status),
  );

  return {
    loading,
    abaAtiva,
    setAbaAtiva,
    pendentes,
    emConfeccao,
    historico,
    atualizarEstado,
  };
};
