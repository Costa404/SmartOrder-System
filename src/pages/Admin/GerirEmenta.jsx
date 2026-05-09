import { useState, useEffect } from "react";
import TabsNav from "../../components/TabsNav";
import PageTitle from "../../components/PageTitle";
import useGerirEmenta from "../../hooks/useGerirEmenta";
import FormularioEmenta from "./SubComponents/FormularioEmenta";
import ListaEmenta from "./SubComponents/ListaEmenta";
import { TABS_ADMIN } from "../../Constants/geralConstants";

const initialFormState = {
  nome: "",
  descricao: "",
  preco: "",
  categoria: "entrada",
};

const GerirEmenta = () => {
  const [abaPrincipal, setAbaPrincipal] = useState("ementa");
  const [idEmEdicao, setIdEmEdicao] = useState(null);

  const {
    listaEmenta,
    carregarEmenta,
    formData,
    setFormData,
    mensagem,
    isLoading,
    handleChange,
    handleSubmit,
    editarPrato,
    apagarPrato,
  } = useGerirEmenta(initialFormState);

  useEffect(() => {
    carregarEmenta();
  }, [carregarEmenta]);

  const handleMudancaAba = (novaAba) => {
    if (novaAba === "formulario" && !idEmEdicao) setFormData(initialFormState);
    if (novaAba === "ementa") {
      setIdEmEdicao(null);
      setFormData(initialFormState);
    }
    setAbaPrincipal(novaAba);
  };

  const iniciarEdicao = (prato) => {
    setFormData(prato);
    setIdEmEdicao(prato.id);
    setAbaPrincipal("formulario");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelarEdicao = () => {
    setFormData(initialFormState);
    setIdEmEdicao(null);
    setAbaPrincipal("ementa");
  };

  const submeterFormulario = async (e) => {
    e.preventDefault();
    if (idEmEdicao) {
      const sucesso = await editarPrato(idEmEdicao, formData);
      if (sucesso) cancelarEdicao();
    } else {
      await handleSubmit(e);
      setAbaPrincipal("ementa");
    }
  };

  const tabsPrincipais = [
    {
      ...TABS_ADMIN.EMENTA,
      count: listaEmenta.length,
    },
    {
      id: TABS_ADMIN.FORMULARIO.id,
      label: idEmEdicao
        ? TABS_ADMIN.FORMULARIO.editar
        : TABS_ADMIN.FORMULARIO.adicionar,
    },
  ];
  return (
    <div className="animate-in fade-in duration-1000">
      <PageTitle title="Gestão de Ementa" subtitle="Administração" />

      <div className="">
        <TabsNav
          tabs={tabsPrincipais}
          activeTab={abaPrincipal}
          onTabChange={handleMudancaAba}
        />
      </div>

      {abaPrincipal === "formulario" && (
        <FormularioEmenta
          formData={formData}
          handleChange={handleChange}
          submeterFormulario={submeterFormulario}
          isLoading={isLoading}
          mensagem={mensagem}
          idEmEdicao={idEmEdicao}
          cancelarEdicao={cancelarEdicao}
          apagarPrato={async (id) => {
            const sucesso = await apagarPrato(id);
            if (sucesso) cancelarEdicao();
          }}
        />
      )}

      {abaPrincipal === "ementa" && (
        <ListaEmenta
          listaEmenta={listaEmenta}
          iniciarEdicao={iniciarEdicao}
          isLoading={isLoading}
        />
      )}
    </div>
  );
};

export default GerirEmenta;
