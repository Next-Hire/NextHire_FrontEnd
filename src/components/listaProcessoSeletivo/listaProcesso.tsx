'use client';

import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useProcessoSeletivo } from "@/hooks/useProcessoSeletivoService";
import { useSetorOcupacao } from "@/hooks/useSetorOcupacaoService";
import { CardProcessoSeletivo2 } from "../cardProcessoSeletivo/cardProcessoSeletivo";
import FiltroProcessoSeletivo from "../filtroProcessoSeletivo/filtroProcessoSeletivov";

export default function ListaProcesso() {
  const { usuario, loading } = useAuth();
  const { listagemProcesso, processoSeletivoGET } = useProcessoSeletivo();
  const { setores, carregarSetores } = useSetorOcupacao();

  const [busca, setBusca] = useState("");
  const [setoresSelecionados, setSetoresSelecionados] = useState<string[]>([
    "Todos os setores", // para começar nessa opcao
  ]);
  const [prioridadesSelecionadas, setPrioridadesSelecionadas] = useState<string[]>([
    "Todas as prioridades",
  ]);

  useEffect(() => {
    if(!loading && usuario)
      listagemProcesso();
    
  }, []);
  
  let empresaIdDoUsuario

  useEffect(() => {
    if (usuario?.empresaId) {
      carregarSetores(usuario.empresaId);
    }
  }, [usuario?.empresaId, carregarSetores]);

  const handleMudarSetores = (novosValores: string[]) => {
    if (novosValores.length === 0) {
      setSetoresSelecionados(["Todos os setores"]);
      return;
    }

    const clicouEmTodos =
      !setoresSelecionados.includes("Todos os setores") &&
      novosValores.includes("Todos os setores");

    if (clicouEmTodos) {
      setSetoresSelecionados(["Todos os setores"]);
      return;
    }

    const semTodos = novosValores.filter((v) => v !== "Todos os setores");
    setSetoresSelecionados(semTodos.length > 0 ? semTodos : ["Todos os setores"]);
  };

  const handleMudarPrioridades = (novosValores: string[]) => {
    if (novosValores.length === 0) {
      setPrioridadesSelecionadas(["Todas as prioridades"]);
      return;
    }

    const clicouEmTodos =
      !prioridadesSelecionadas.includes("Todas as prioridades") &&
      novosValores.includes("Todas as prioridades");

    if (clicouEmTodos) {
      setPrioridadesSelecionadas(["Todas as prioridades"]);
      return;
    }

    const semTodas = novosValores.filter((v) => v !== "Todas as prioridades");
    setPrioridadesSelecionadas(
      semTodas.length > 0 ? semTodas : ["Todas as prioridades"]
    );
  };

  // aplica todos os filtros simultaneamente 
  // e segura a memoria no navegador do ultimo selecionado
  const processosFiltrados = useMemo(() => {
    const termo = busca.trim().toLowerCase();

    return processoSeletivoGET.filter((processo) => {
      //validacao do JWT (se o empresaId for nulo)
      if (usuario?.empresaId && processo.empresaId !== usuario.empresaId) {
        return false;
      }

      //filtro dos textos possuiveis
      if (termo) {
        const correspondeTexto =
          processo.nomeVaga.toLowerCase().includes(termo) ||
          processo.tituloProcesso.toLowerCase().includes(termo) ||
          processo.nomeGestor.toLowerCase().includes(termo) ||
          processo.nomeSetor.toLowerCase().includes(termo);

        if (!correspondeTexto) return false;
      }

      // Select de setores
      if (!setoresSelecionados.includes("Todos os setores")) {
        if (!setoresSelecionados.includes(processo.nomeSetor)) {
          return false;
        }
      }

      // Select de prioridades
      if (!prioridadesSelecionadas.includes("Todas as prioridades")) {
        if (!prioridadesSelecionadas.includes(processo.tipoPrioridade)) {
          return false;
        }
      }

      return true;
    });
  }, [
    processoSeletivoGET,
    usuario?.empresaId,
    busca,
    setoresSelecionados,
    prioridadesSelecionadas,
  ]);

  // Totais calculados dinamicamente a partir dos resultados filtrados
  const totalProcessos = processosFiltrados.length;
  const totalCandidatos = useMemo(
    () =>
      processosFiltrados.reduce(
        (acumulador, item) => acumulador + (item.totalCandidatos ?? 0),
        0
      ),
    [processosFiltrados]
  );

  return (
    <>
      <FiltroProcessoSeletivo
        busca={busca}
        onChangeBusca={setBusca}
        setoresDisponiveis={setores}
        setoresSelecionados={setoresSelecionados}
        mudarSetores={handleMudarSetores}
        prioridadesSelecionadas={prioridadesSelecionadas}
        mudarPrioridades={handleMudarPrioridades}
        totalCandidatos={totalCandidatos}
        totalProcessos={totalProcessos}
      />

      <section className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6 justify-between gap-8">
        {processosFiltrados.length > 0 ? (
          processosFiltrados.map((item) => (
            <CardProcessoSeletivo2
              key={item.processoSeletivoId}
              dados={item}
              prioridade_vaga_enum={item.tipoPrioridade}
            />
          ))
        ) : (
          <p className="text-gray-500 col-span-full">
            Nenhum processo seletivo encontrado para os filtros selecionados.
          </p>
        )}
      </section>
    </>
  );
}