"use client";

import Header from "@/components/header/header";
import { Search } from "lucide-react";
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectPositioner,
  SelectPopup,
  SelectItem,
} from "@/components/select/select";
import CardProcessoSeletivo, {
  CardProcessoSeletivo2,
} from "@/components/cardProcessoSeletivo/cardProcessoSeletivo";
import { useEffect, useState } from "react";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
import { useProcessoSeletivo } from "@/hooks/useProcessoSeletivoService";
import FiltroProcessoSeletivo from "@/components/filtroProcessoSeletivo/filtroProcessoSeletivo"
export interface Setor {
  setor: string;
}

const setores: Setor[] = [
  { setor: "TI" },
  { setor: "RH" },
  { setor: "Administração" },
];

export interface Prioridade {
  prioridade: string;
}

const prioridades: Prioridade[] = [
  { prioridade: "Prioridade Alta" },
  { prioridade: "Prioridade Média" },
  { prioridade: "Prioridade Baixa" },
];

export default function ProcessoSeletivoPage() {
  const[lerProcesso, setLerProcesso] = useState<lerProcessoSeletivoDTO[]>([])

  const { listagemProcesso, processoSeletivoGET } = useProcessoSeletivo();

  useEffect(() => {
    listagemProcesso();
  }, []);

  const [setoresSelecionados, setSetoresSelecionados] = useState<string[]>([
    "Todos os setores",
  ]);
  const [selectSetoresAberto, setSelectSetoresAberto] = useState(false);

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
      setSelectSetoresAberto(false);
      return;
    }

    const semTodos = novosValores.filter((v) => v !== "Todos os setores");
    setSetoresSelecionados(
      semTodos.length > 0 ? semTodos : ["Todos os setores"],
    );
  };

  const [prioridadesSelecionadas, setPrioridadesSelecionadas] = useState<
    string[]
  >(["Todas as prioridades"]);
  const [selectPrioridadeAberta, setSelectPrioridadeAberta] = useState(false);

  const handleMudarPrioridades = (novosValores: string[]) => {
    if (novosValores.length === 0) {
      setPrioridadesSelecionadas(["Todas as prioridades"]);
      return;
    }

    const clicouEmTodas =
      !prioridadesSelecionadas.includes("Todas as prioridades") &&
      novosValores.includes("Todas as prioridades");

    if (clicouEmTodas) {
      setPrioridadesSelecionadas(["Todas as prioridades"]);
      setSelectPrioridadeAberta(false);
      return;
    }

    const semTodas = novosValores.filter((v) => v !== "Todas as prioridades");
    setPrioridadesSelecionadas(
      semTodas.length > 0 ? semTodas : ["Todas as prioridades"],
    );
  };

  return (
    <>
      <Header />
      <main className="containerMainProcessoSeletivo flex justify-center min-h-[88vh] py-8">
        <div className="layoutGuide flex flex-col w-4/5 gap-[3vw]">
        

            <FiltroProcessoSeletivo/>
          <section className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 gap-6 justify-between gap-8">
             {processoSeletivoGET.length > 0 ? (
              processoSeletivoGET.map((item) => (
                <CardProcessoSeletivo2
                  key={item.processoSeletivoId}
                  dados={item}
                  prioridade_vaga_enum={item.tipoPrioridade}
                />
              ))
            ) : (
              <p className="text-gray-500 col-span-full">
                Nenhum processo seletivo encontrado.
              </p>
            )}

            {/* TODO */}
          </section>
        </div>
      </main>
    </>
  );
}
