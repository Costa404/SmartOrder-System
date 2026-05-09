import { useCallback, useState } from "react";
import api from "../services/api";

const useGerirEmenta = (initialState) => {
  const [formData, setFormData] = useState(initialState);
  const [mensagem, setMensagem] = useState({ texto: "", tipo: "" });
  const [isLoading, setIsLoading] = useState(false);
  const [listaEmenta, setListaEmenta] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const feedback = (texto, tipo) => {
    setMensagem({ texto, tipo });
    setTimeout(() => setMensagem({ texto: "", tipo: "" }), 3000);
  };

  const carregarEmenta = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await api.get("/menu");
      setListaEmenta(res.data);
    } catch (error) {
      console.error("Erro ao carregar ementa:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await api.post("/menu", {
        ...formData,
        preco: parseFloat(formData.formData ? formData.preco : formData.preco),
      });

      feedback("Item adicionado à ementa com sucesso.", "sucesso");
      setFormData(initialState);
      await carregarEmenta();
    } catch {
      feedback("Erro ao adicionar item.", "erro");
    } finally {
      setIsLoading(false);
    }
  };

  // PUT: Editar o prato
  const editarPrato = async (idDoPrato, pratoComAlteracoes) => {
    setIsLoading(true);
    try {
      await api.put(`/menu/${idDoPrato}`, {
        ...pratoComAlteracoes,
        preco: parseFloat(pratoComAlteracoes.preco),
      });

      feedback("Prato atualizado com sucesso!", "sucesso");
      await carregarEmenta();
      return true;
    } catch (error) {
      console.error("Erro ao atualizar o prato:", error);
      feedback("Erro ao atualizar o prato.", "erro");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  //ApaGAR Prato
  const apagarPrato = async (idDoPrato) => {
    setIsLoading(true);
    try {
      await api.delete(`/menu/${idDoPrato}`);
      setListaEmenta((prev) => prev.filter((p) => p.id !== idDoPrato));
      feedback("Prato apagado com sucesso!", "sucesso");
      return true;
    } catch (error) {
      console.error("Erro ao apagar o prato:", error);
      feedback("Erro ao apagar o prato.", "erro");
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  return {
    apagarPrato,
    formData,
    mensagem,
    isLoading,
    handleChange,
    handleSubmit,
    editarPrato,
    setFormData,
    listaEmenta,
    carregarEmenta,
  };
};

export default useGerirEmenta;
