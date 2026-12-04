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

export default function ProcessoSeletivoPage() {

  return (
    <>
      <Header />
      <main className="containerMainProcessoSeletivo flex justify-center min-h-[88vh] py-8">
        <div className="layoutGuide flex flex-col w-4/5 gap-[3vw]">
        <ListaProcesso/>
        </div>
      </main>
    </>
  );
}
