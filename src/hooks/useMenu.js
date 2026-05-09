import { useState, useEffect } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export const useMenu = () => {
  const { user } = useAuth();
  const [menuItems, setMenuItems] = useState([]);
  const [carrinho, setCarrinho] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // 1. Carregar Ementa
  useEffect(() => {
    const carregarMenu = async () => {
      try {
        const response = await api.get("/menu");
        setMenuItems(response.data);
      } catch {
        setErro("Erro ao carregar a ementa.");
      } finally {
        setLoading(false);
      }
    };
    carregarMenu();
  }, []);

  // 2. Gestão do Carrinho
  const adicionarAoCarrinho = (item) => {
    setCarrinho((prev) => {
      const existe = prev.find((i) => i.id === item.id);
      if (existe) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantidade: i.quantidade + 1 } : i,
        );
      }
      return [...prev, { ...item, quantidade: 1 }];
    });
    setSucesso("");
  };

  const removerDoCarrinho = (itemId) => {
    setCarrinho((prev) => {
      const existe = prev.find((i) => i.id === itemId);
      if (existe?.quantidade === 1) {
        return prev.filter((i) => i.id !== itemId);
      }
      return prev.map((i) =>
        i.id === itemId ? { ...i, quantidade: i.quantidade - 1 } : i,
      );
    });
  };

  const totalPedido = carrinho.reduce(
    (acc, item) => acc + item.preco * item.quantidade,
    0,
  );

  // 3. Enviar Pedido para a API
  const enviarPedido = async () => {
    if (carrinho.length === 0 || isSubmitting) return;

    setIsSubmitting(true);
    setErro("");

    const novaEncomenda = {
      clienteId: String(user.id),
      clienteNome: user?.name || "Cliente VIP",
      items: carrinho.map((c) => ({
        menuId: c.id,
        nome: c.nome,
        quantidade: c.quantidade,
      })),
      total: totalPedido,
      status: "pendente",
      dataPedido: new Date().toISOString(),
    };

    try {
      await api.post("/encomendas", novaEncomenda);
      setSucesso("Pedido enviado com sucesso!");
      setCarrinho([]);
    } catch {
      setErro("Erro ao enviar o pedido. Verifique a ligação.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    menuItems,
    carrinho,
    loading,
    erro,
    sucesso,
    isSubmitting,
    totalPedido,
    adicionarAoCarrinho,
    removerDoCarrinho,
    enviarPedido,
  };
};
