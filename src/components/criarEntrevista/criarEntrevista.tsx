"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Plus, X } from "lucide-react";
import { toast } from "sonner";
import {
  CriarEntrevistaDTO,
  EntrevistaApiDTO,
  TipoEntrevistaApiDTO,
} from "@/@types/entrevistaTypes";
import { candidatoGET } from "@/service/usuarioService";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectPositioner,
  SelectPopup,
  SelectItem,
} from "@/components/select/select";

type CriarEntrevistaProps = {
  tiposEntrevista: TipoEntrevistaApiDTO[];
  salvando: boolean;
  onCadastrar: (dados: CriarEntrevistaDTO) => Promise<EntrevistaApiDTO | null>;
  processos: lerProcessoSeletivoDTO[];
  candidatos: candidatoGET[];
};

function montarDataIsoLocal(data: Date, hora: string): string {
  return `${format(data, "yyyy-MM-dd")}T${hora}:00`;
}

function validarUrlOpcional(valor: string): boolean {
  try {
    const url = new URL(valor);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export default function CriarEntrevista({
  tiposEntrevista,
  salvando,
  onCadastrar,
  processos = [],
  candidatos = [],
}: CriarEntrevistaProps) {
  const [aberto, setAberto] = useState(false);
  const [tituloEntrevista, setTituloEntrevista] = useState("");
  const [processoSeletivoId, setProcessoSeletivoId] = useState("");
  const [candidatoId, setCandidatoId] = useState("");
  const [tipoEntrevistaId, setTipoEntrevistaId] = useState("");
  const [linkEntrevista, setLinkEntrevista] = useState("");
  const [dataEntrevista, setDataEntrevista] = useState<Date | undefined>(
    () => new Date()
  );
  const [horarioInicio, setHorarioInicio] = useState("09:00");
  const [horarioTermino, setHorarioTermino] = useState("10:00");

  function resetarFormulario() {
    setTituloEntrevista("");
    setProcessoSeletivoId("");
    setCandidatoId("");
    setTipoEntrevistaId("");
    setLinkEntrevista("");
    setDataEntrevista(new Date());
    setHorarioInicio("09:00");
    setHorarioTermino("10:00");
  }

  function fecharModal() {
    if (salvando) return;
    setAberto(false);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!tituloEntrevista.trim()) {
      toast.warning("Informe o título da entrevista.");
      return;
    }

    if (!processoSeletivoId || !candidatoId || !tipoEntrevistaId) {
      toast.warning("Selecione processo seletivo, candidato e etapa.");
      return;
    }

    if (!dataEntrevista) {
      toast.warning("Selecione a data da entrevista.");
      return;
    }

    if (horarioTermino <= horarioInicio) {
      toast.warning("O horário de término deve ser posterior ao de início.");
      return;
    }

    const linkLimpo = linkEntrevista.trim();
    if (linkLimpo && !validarUrlOpcional(linkLimpo)) {
      toast.warning("Informe um link válido (ex.: https://meet.google.com/...).");
      return;
    }

    const candidatoSelecionado = candidatos.find(
      (c) => String(c.candidatoId) === candidatoId
    );

    if (!candidatoSelecionado) {
      toast.error("Candidato inválido.");
      return;
    }

    const payload: CriarEntrevistaDTO = {
      tituloEntrevista: tituloEntrevista.trim(),
      dataInicio: montarDataIsoLocal(dataEntrevista, horarioInicio),
      dataEncerra: montarDataIsoLocal(dataEntrevista, horarioTermino),
      processoSeletivoId: Number(processoSeletivoId),
      tipoEntrevistaId: Number(tipoEntrevistaId),
      linkEntrevista: linkLimpo,
      candidatosIds: [candidatoSelecionado.candidatoId],
      nomeCandidato: candidatoSelecionado.nome,
    };

    const criada = await onCadastrar(payload);

    if (criada) {
      resetarFormulario();
      setAberto(false);
    }
  }

  const labelProcesso =
    processos.find((p) => String(p.processoSeletivoId) === processoSeletivoId)
      ?.tituloProcesso ?? "Selecione o processo seletivo";

  const labelCandidato =
    candidatos.find((c) => String(c.candidatoId) === candidatoId)?.nome ??
    "Selecione o candidato";

  const labelTipo =
    tiposEntrevista.find((t) => String(t.tipoEntrevistaId) === tipoEntrevistaId)
      ?.nome ?? "Selecione a etapa";

  return (
    <>
      <button
        type="button"
        onClick={() => setAberto(true)}
        className="flex items-center gap-2 bg-blue-950 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-900 transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        Agendar Entrevista
      </button>

      {aberto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-2xl font-bold text-blue-950 font-(family-name:--font-instrument-sans)">
                Agendar Entrevista
              </h2>
              <button
                type="button"
                onClick={fecharModal}
                disabled={salvando}
                aria-label="Fechar modal"
                className="text-slate-500 hover:text-blue-950 disabled:opacity-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-blue-950">
                  Título da entrevista
                </label>
                <input
                  type="text"
                  value={tituloEntrevista}
                  onChange={(e) => setTituloEntrevista(e.target.value)}
                  placeholder="Ex.: Entrevista Técnica - Front-end"
                  className="border border-slate-300 rounded-md px-3 py-2 text-sm text-blue-950 focus:outline-none focus:border-blue-950"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-blue-950">
                  Processo seletivo
                </label>
                <SelectRoot
                  value={processoSeletivoId}
                  onValueChange={(val) => setProcessoSeletivoId(val ?? "")}
                >
                  <SelectTrigger className="h-10 w-full">
                    <SelectValue placeholder="Selecione o processo seletivo">
                      {labelProcesso}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectPositioner>
                      <SelectPopup>
                        {processos.map((processo) => (
                          <SelectItem
                            key={processo.processoSeletivoId}
                            value={String(processo.processoSeletivoId)}
                          >
                            {processo.tituloProcesso}
                          </SelectItem>
                        ))}
                      </SelectPopup>
                    </SelectPositioner>
                  </SelectPortal>
                </SelectRoot>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-blue-950">
                  Candidato
                </label>
                <SelectRoot
                  value={candidatoId}
                  onValueChange={(val) => setCandidatoId(val ?? "")}
                >
                  <SelectTrigger className="h-10 w-full">
                    <SelectValue placeholder="Selecione o candidato">
                      {labelCandidato}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectPositioner>
                      <SelectPopup>
                        {candidatos.map((candidato) => (
                          <SelectItem
                            key={candidato.candidatoId}
                            value={String(candidato.candidatoId)}
                          >
                            {candidato.nome} ({candidato.email})
                          </SelectItem>
                        ))}
                      </SelectPopup>
                    </SelectPositioner>
                  </SelectPortal>
                </SelectRoot>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-blue-950">
                  Etapa / Tipo da entrevista
                </label>
                <SelectRoot
                  value={tipoEntrevistaId}
                  onValueChange={(val) => setTipoEntrevistaId(val ?? "")}
                >
                  <SelectTrigger className="h-10 w-full">
                    <SelectValue placeholder="Selecione a etapa">
                      {labelTipo}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectPortal>
                    <SelectPositioner>
                      <SelectPopup>
                        {tiposEntrevista.map((tipo) => (
                          <SelectItem
                            key={tipo.tipoEntrevistaId}
                            value={String(tipo.tipoEntrevistaId)}
                          >
                            {tipo.nome}
                          </SelectItem>
                        ))}
                      </SelectPopup>
                    </SelectPositioner>
                  </SelectPortal>
                </SelectRoot>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-sm font-semibold text-blue-950">
                  Link da reunião{" "}
                  <span className="font-normal text-slate-500">(opcional)</span>
                </label>
                <input
                  type="url"
                  value={linkEntrevista}
                  onChange={(e) => setLinkEntrevista(e.target.value)}
                  placeholder="https://meet.google.com/..."
                  className="border border-slate-300 rounded-md px-3 py-2 text-sm text-blue-950 focus:outline-none focus:border-blue-950"
                />
                <span className="text-xs text-slate-500">
                  Deixe em branco para gerar o link automaticamente pelo Google Meet.
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-blue-950">
                    Data
                  </label>
                  <input
                    type="date"
                    value={
                      dataEntrevista ? format(dataEntrevista, "yyyy-MM-dd") : ""
                    }
                    onChange={(e) => {
                      const valor = e.target.value;
                      if (!valor) {
                        setDataEntrevista(undefined);
                        return;
                      }
                      const [ano, mes, dia] = valor.split("-").map(Number);
                      setDataEntrevista(new Date(ano, mes - 1, dia));
                    }}
                    className="border border-slate-300 rounded-md px-3 py-2 text-sm text-blue-950 focus:outline-none focus:border-blue-950"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-blue-950">
                    Início
                  </label>
                  <input
                    type="time"
                    value={horarioInicio}
                    onChange={(e) => setHorarioInicio(e.target.value)}
                    className="border border-slate-300 rounded-md px-3 py-2 text-sm text-blue-950 focus:outline-none focus:border-blue-950"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label className="text-sm font-semibold text-blue-950">
                    Término
                  </label>
                  <input
                    type="time"
                    value={horarioTermino}
                    onChange={(e) => setHorarioTermino(e.target.value)}
                    className="border border-slate-300 rounded-md px-3 py-2 text-sm text-blue-950 focus:outline-none focus:border-blue-950"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={fecharModal}
                  disabled={salvando}
                  className="botaoClaro disabled:opacity-50"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={salvando}
                  className="bg-blue-950 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-900 disabled:opacity-50 cursor-pointer"
                >
                  {salvando ? "Agendando..." : "Confirmar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}