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
import {
  CardProcessoSeletivo2,
} from "@/components/cardProcessoSeletivo/cardProcessoSeletivo";
import { useEffect, useState } from "react";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
import { useProcessoSeletivo } from "@/hooks/useProcessoSeletivoService";
import ListaProcesso from "@/components/listaProcessoSeletivo/listaProcesso";
import { useAuth } from "@/context/AuthContext";
import { toast } from "sonner";

export default function ProcessoSeletivoPage() {
   const { empresaId } = useAuth()
  const [lerProcesso, setLerProcesso] = useState<lerProcessoSeletivoDTO[]>([])
  const { listagemProcesso, processoSeletivoGET, listarProcessoSeletivoPorEmpresa } = useProcessoSeletivo();
  useEffect(() => {
    listagemProcesso();
        if(empresaId == null)
      {
        toast.error("Sem nenhum processo Seletivo no momento!")
        return
      }

    listarProcessoSeletivoPorEmpresa(empresaId);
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
          <ListaProcesso />
        </div>
      </main>
    </>
  );
}
