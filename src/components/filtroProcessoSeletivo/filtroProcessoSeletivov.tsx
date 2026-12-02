'use client';

import { useState } from "react";
import { Search } from "lucide-react";
import { setorOcupacaoGET } from "@/@types/setorOcupacaoTypes";
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectPositioner,
  SelectPopup,
  SelectItem,
} from "@/components/select/select";

const prioridades = [
  { prioridade: "Prioridade Alta" },
  { prioridade: "Prioridade Média" },
  { prioridade: "Prioridade Baixa" },
];

//props para componentizar na lista
interface FiltroProcessoSeletivoProps {
  busca: string;
  onChangeBusca: (valor: string) => void;
  setoresDisponiveis: setorOcupacaoGET[];
  setoresSelecionados: string[];
  mudarSetores: (valores: string[]) => void;
  prioridadesSelecionadas: string[];
  mudarPrioridades: (valores: string[]) => void;
  totalCandidatos: number;
  totalProcessos: number;
}

export default function FiltroProcessoSeletivo({
  busca,
  onChangeBusca,
  setoresDisponiveis,
  setoresSelecionados,
  mudarSetores,
  prioridadesSelecionadas,
  mudarPrioridades,
  totalCandidatos,
  totalProcessos,
}: FiltroProcessoSeletivoProps) {
  const [selectSetoresAberto, setSelectSetoresAberto] = useState(false);
  const [selectPrioridadeAberta, setSelectPrioridadeAberta] = useState(false);

  const handleSelectSetores = (novosValores: string[]) => {
    const clicouEmTodos =
      !setoresSelecionados.includes("Todos os setores") &&
      novosValores.includes("Todos os setores");

    if (clicouEmTodos) {
      setSelectSetoresAberto(false);
    }
    mudarSetores(novosValores);
  };

  const handleSelectPrioridades = (novosValores: string[]) => {
    const clicouEmTodas =
      !prioridadesSelecionadas.includes("Todas as prioridades") &&
      novosValores.includes("Todas as prioridades");

    if (clicouEmTodas) {
      setSelectPrioridadeAberta(false);
    }
    mudarPrioridades(novosValores);
  };

  return (
    <section className="topoFiltros">
      <article className="card flex flex-col gap-6">
        <h1 className="titulo">Processos Seletivos em Andamento</h1>

        <div className="filtros flex flex-wrap items-center gap-8">
          <div className="relative">
            <Search className="absolute inset-y-0 left-3 my-auto h-4 w-4" />
            <input
              type="text"
              value={busca}
              onChange={(e) => onChangeBusca(e.target.value)}
              placeholder="Pesquisar por processo, vaga, gestor..."
              className="inputFiltro pl-[32px]!"
            />
          </div>

          <div className="flex flex-col">
            <SelectRoot
              multiple
              open={selectSetoresAberto}
              onOpenChange={setSelectSetoresAberto}
              value={setoresSelecionados}
              onValueChange={handleSelectSetores}
            >
              <SelectTrigger>
                <SelectValue placeholder="Todos os setores">
                  {(valores: string[]) => {
                    if (!valores || valores.length === 0 || 
                      (setoresDisponiveis.length > 0 && valores.length === setoresDisponiveis.length) ||
                      valores.includes("Todos os setores")
                       ){
                      return "Todos os setores";
                        }

                    return valores.join(", ");
                  }}
                </SelectValue>
              </SelectTrigger>

              <SelectPortal>
                <SelectPositioner>
                  <SelectPopup className="flex flex-col gap-1">
                    <SelectItem value="Todos os setores">
                      Todos os setores
                    </SelectItem>

                    {setoresDisponiveis.map((item) => (
                      <SelectItem
                        key={item.setorOcupacaoId}
                        value={item.nomeSetor}
                      >
                        {item.nomeSetor}
                      </SelectItem>
                    ))}
                  </SelectPopup>
                </SelectPositioner>
              </SelectPortal>
            </SelectRoot>
          </div>

          <div className="flex flex-col">
            <SelectRoot
              multiple
              open={selectPrioridadeAberta}
              onOpenChange={setSelectPrioridadeAberta}
              value={prioridadesSelecionadas}
              onValueChange={handleSelectPrioridades}
            >
              <SelectTrigger>
                <SelectValue placeholder="Todas as prioridades">
                  {(valores: string[]) => {
                    if ( !valores || valores.length === 0 || valores.length === prioridades.length || 
                      valores.includes("Todas as prioridades")
                       ){
                          return "Todas as prioridades";
                        }
                        
                    return valores.join(", ");
                  }}
                </SelectValue>
              </SelectTrigger>

              <SelectPortal>
                <SelectPositioner>
                  <SelectPopup className="flex flex-col gap-1">
                    <SelectItem value="Todas as prioridades">
                      Todas as prioridades
                    </SelectItem>

                    {prioridades.map((item) => (
                      <SelectItem key={item.prioridade} value={item.prioridade}>
                        {item.prioridade}
                      </SelectItem>
                    ))}
                  </SelectPopup>
                </SelectPositioner>
              </SelectPortal>
            </SelectRoot>
          </div>
        </div>

        <div className="flex gap-10 font-medium text-base text-blue-950 font-(family-name:--font-instrument-sans)">
          <div>
            <p>
              <span>{totalCandidatos}</span> Candidatos totais
            </p>
          </div>
          <div>
            <p>
              <span>{totalProcessos}</span> Processos seletivos em andamento
            </p>
          </div>
        </div>
      </article>
    </section>
  );
}