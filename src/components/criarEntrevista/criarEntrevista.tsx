"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { CalendarIcon, Plus, X } from "lucide-react";
import { toast } from "sonner";
import {
  CriarEntrevistaDTO,
  EntrevistaApiDTO,
  TipoEntrevistaApiDTO,
} from "@/@types/entrevistaTypes";
import { candidatoGET } from "@/service/usuarioService";
import { lerProcessoSeletivoDTO } from "@/@types/processoTypes";
import { useProcessoSeletivo } from "@/hooks/useProcessoSeletivoService"; // ajuste o caminho se o arquivo tiver outro nome
import { Calendar } from "@/components/calendario/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/calendario/popover";
import {
  SelectRoot,
  SelectTrigger,
  SelectValue,
  SelectPortal,
  SelectPositioner,
  SelectPopup,
  SelectItem,
} from "@/components/select/select";
import "./criarEntrevista.css";

type CriarEntrevistaProps = {
  tiposEntrevista: TipoEntrevistaApiDTO[];
  salvando: boolean;
  onCadastrar: (dados: CriarEntrevistaDTO) => Promise<EntrevistaApiDTO | null>;
  processos: lerProcessoSeletivoDTO[];
  candidatos?: candidatoGET[];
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

/**
 * Extrai os candidatos retornados pelo PainelProcessoSeletivoDTO e complementa
 * dados ausentes (como e-mail) a partir da lista geral de candidatos, se disponível.
 */
function extrairCandidatosDoProcesso(
  painel: unknown,
  catalogoCandidatos: candidatoGET[]
): candidatoGET[] {
  if (!painel || typeof painel !== "object") return [];

  const dados = painel as Record<string, any>;
  const listaBruta: any[] = Array.isArray(dados.candidatos)
    ? dados.candidatos
    : Array.isArray(dados.candidatosProcesso)
      ? dados.candidatosProcesso
      : Array.isArray(dados.inscritos)
        ? dados.inscritos
        : [];

  const mapaPorId = new Map(catalogoCandidatos.map((c) => [c.candidatoId, c]));
  const resultado: candidatoGET[] = [];
  const idsVistos = new Set<number>();

  for (const item of listaBruta) {
    const id = Number(item?.candidatoId ?? item?.usuarioId ?? item?.id);
    if (!id || Number.isNaN(id) || idsVistos.has(id)) continue;

    idsVistos.add(id);
    const doCatalogo = mapaPorId.get(id);

    resultado.push({
      candidatoId: id,
      nome: item?.nome ?? item?.nomeCandidato ?? doCatalogo?.nome ?? `Candidato #${id}`,
      email: item?.email ?? item?.emailCandidato ?? doCatalogo?.email ?? "",
      tipoUsuario: item?.tipoUsuario ?? doCatalogo?.tipoUsuario ?? "candidato",
      statusUsuario: item?.statusUsuario ?? doCatalogo?.statusUsuario ?? true,
    });
  }

  return resultado;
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

  const [candidatosDoProcesso, setCandidatosDoProcesso] = useState<candidatoGET[]>([]);
  const [carregandoCandidatos, setCarregandoCandidatos] = useState(false);

  const { buscarPorId } = useProcessoSeletivo();

  // Sempre que o processo seletivo mudar, busca os candidatos vinculados a ele
  useEffect(() => {
    setCandidatoId("");

    const idNumerico = Number(processoSeletivoId);
    if (!idNumerico) {
      setCandidatosDoProcesso([]);
      return;
    }

    let cancelado = false;

    async function carregarCandidatosDoProcesso() {
      setCarregandoCandidatos(true);
      const painel = await buscarPorId(idNumerico);

      if (!cancelado) {
        setCandidatosDoProcesso(extrairCandidatosDoProcesso(painel, candidatos));
        setCarregandoCandidatos(false);
      }
    }

    carregarCandidatosDoProcesso();

    return () => {
      cancelado = true;
    };
  }, [processoSeletivoId, buscarPorId, candidatos]);

  function resetarFormulario() {
    setTituloEntrevista("");
    setProcessoSeletivoId("");
    setCandidatoId("");
    setCandidatosDoProcesso([]);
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

    const candidatoSelecionado = candidatosDoProcesso.find(
      (c) => String(c.candidatoId) === candidatoId
    );

    if (!candidatoSelecionado) {
      toast.error("Candidato inválido para o processo seletivo selecionado.");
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

  const labelCandidato = !processoSeletivoId
    ? "Selecione um processo seletivo primeiro"
    : carregandoCandidatos
      ? "Carregando candidatos..."
      : candidatosDoProcesso.length === 0
        ? "Nenhum candidato neste processo"
        : (candidatosDoProcesso.find((c) => String(c.candidatoId) === candidatoId)
            ?.nome ?? "Selecione o candidato");

  const labelTipo =
    tiposEntrevista.find((t) => String(t.tipoEntrevistaId) === tipoEntrevistaId)
      ?.nome ?? "Selecione a etapa";

  const classeCampoAzul =
    "input border-blue-950! text-blue-950! focus:border-blue-950! focus-visible:border-blue-950! outline-blue-950!";

  return (
    <div>
      <button
        type="button"
        className="botaoEscuro flex items-center justify-center gap-2"
        onClick={() => setAberto(true)}
      >
        <Plus className="w-5 h-5" />
        Agendar nova entrevista
      </button>

      <div
        className={`sobreposicaoCriarEntrevista ${
          aberto
            ? "opacity-100 visible pointer-events-auto"
            : "opacity-0 invisible pointer-events-none"
        }`}
        onClick={fecharModal}
        aria-hidden={!aberto}
      >
        <div
          className={`card w-170 max-w-[95vw] max-h-[90vh] overflow-y-auto p-8 flex flex-col gap-6 justify-center transition-all duration-300 ease-out ${
            aberto
              ? "opacity-100 scale-100 translate-y-0"
              : "opacity-0 scale-95 translate-y-4"
          }`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Cabeçalho do Modal */}
          <div className="flex items-center justify-between pb-4">
            <h3 className="tituloCriarEntrevista">Agendar nova entrevista</h3>
            <button
              type="button"
              onClick={fecharModal}
              disabled={salvando}
              className="botaoClaro disabled:opacity-50"
              aria-label="Fechar modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Formulário do Pop-up */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="flex flex-col">
              <label className="label">Título da entrevista</label>
              <input
                type="text"
                value={tituloEntrevista}
                onChange={(e) => setTituloEntrevista(e.target.value)}
                placeholder="Ex.: Entrevista Técnica - Front-end"
                className={classeCampoAzul}
              />
            </div>

            <div className="flex flex-col">
              <label className="label">Processo seletivo</label>
              <SelectRoot
                value={processoSeletivoId}
                onValueChange={(val) => setProcessoSeletivoId(val ?? "")}
              >
                <SelectTrigger
                  className={`${classeCampoAzul} flex items-center justify-between h-10 w-full cursor-pointer`}
                >
                  <SelectValue
                    placeholder="Selecione o processo seletivo"
                    className="text-blue-950! truncate"
                  >
                    {labelProcesso}
                  </SelectValue>
                </SelectTrigger>
                <SelectPortal>
                  <SelectPositioner>
                    <SelectPopup className="max-h-60 overflow-y-auto">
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

            <div className="flex flex-col">
              <label className="label">Candidato</label>
              <SelectRoot
                value={candidatoId}
                onValueChange={(val) => setCandidatoId(val ?? "")}
                disabled={
                  !processoSeletivoId ||
                  carregandoCandidatos ||
                  candidatosDoProcesso.length === 0
                }
              >
                <SelectTrigger
                  className={`${classeCampoAzul} flex items-center justify-between h-10 w-full cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed`}
                >
                  <SelectValue
                    placeholder="Selecione o candidato"
                    className="text-blue-950! truncate"
                  >
                    {labelCandidato}
                  </SelectValue>
                </SelectTrigger>
                <SelectPortal>
                  <SelectPositioner>
                    <SelectPopup className="max-h-60 overflow-y-auto">
                      {candidatosDoProcesso.length === 0 ? (
                        <p className="px-3 py-2 text-sm text-blue-950/60 font-(family-name:--font-jost)">
                          Nenhum candidato vinculado a este processo seletivo.
                        </p>
                      ) : (
                        candidatosDoProcesso.map((candidato) => (
                          <SelectItem
                            key={candidato.candidatoId}
                            value={String(candidato.candidatoId)}
                          >
                            {candidato.email
                              ? `${candidato.nome} (${candidato.email})`
                              : candidato.nome}
                          </SelectItem>
                        ))
                      )}
                    </SelectPopup>
                  </SelectPositioner>
                </SelectPortal>
              </SelectRoot>
            </div>

            <div className="flex flex-col">
              <label className="label">Etapa da entrevista</label>
              <SelectRoot
                value={tipoEntrevistaId}
                onValueChange={(val) => setTipoEntrevistaId(val ?? "")}
              >
                <SelectTrigger
                  className={`${classeCampoAzul} flex items-center justify-between h-10 w-full cursor-pointer`}
                >
                  <SelectValue
                    placeholder="Selecione a etapa"
                    className="text-blue-950! truncate"
                  >
                    {labelTipo}
                  </SelectValue>
                </SelectTrigger>
                <SelectPortal>
                  <SelectPositioner>
                    <SelectPopup className="max-h-60 overflow-y-auto">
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

            <div className="flex flex-col">
              <label className="label">
                Link da reunião{" "}
                <span className="font-normal opacity-60">(opcional)</span>
              </label>
              <input
                type="text"
                value={linkEntrevista}
                onChange={(e) => setLinkEntrevista(e.target.value)}
                placeholder="https://meet.google.com/..."
                className={classeCampoAzul}
              />
              <span className="text-xs text-blue-950/60 mt-1">
                Deixe em branco para gerar o link automaticamente pelo Google Meet.
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {/* Data da entrevista */}
              <div className="flex flex-col">
                <label className="label">Data</label>
                <Popover>
                  <PopoverTrigger
                    className={`${classeCampoAzul} flex items-center justify-between cursor-pointer`}
                  >
                    <span
                      className={
                        dataEntrevista
                          ? "text-blue-950 font-medium"
                          : "text-blue-950/50"
                      }
                    >
                      {dataEntrevista
                        ? format(dataEntrevista, "dd/MM/yyyy", { locale: ptBR })
                        : "Selecione a data"}
                    </span>
                    <CalendarIcon className="w-4 h-4 text-blue-950 shrink-0" />
                  </PopoverTrigger>
                  <PopoverContent
                    align="start"
                    className="z-50 w-auto p-3 bg-white border-2 border-blue-950 rounded-lg shadow-lg"
                  >
                    <Calendar
                      mode="single"
                      selected={dataEntrevista}
                      onSelect={setDataEntrevista}
                      locale={ptBR}
                      className="font-(family-name:--font-jost) text-blue-950"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              {/* Horário de Início */}
              <div className="flex flex-col">
                <label className="label">Horário de início</label>
                <input
                  type="time"
                  value={horarioInicio}
                  onChange={(e) => setHorarioInicio(e.target.value)}
                  className={classeCampoAzul}
                />
              </div>

              {/* Horário de Término */}
              <div className="flex flex-col">
                <label className="label">Horário de término</label>
                <input
                  type="time"
                  value={horarioTermino}
                  onChange={(e) => setHorarioTermino(e.target.value)}
                  className={classeCampoAzul}
                />
              </div>
            </div>

            {/* Rodapé com botões de ação */}
            <div className="flex items-center justify-end gap-4 pt-4 border-t border-blue-950/15">
              <button
                type="button"
                onClick={fecharModal}
                disabled={salvando}
                className="botaoClaro mx-0 w-auto disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={salvando}
                className="botaoEscuro flex items-center justify-center disabled:opacity-50"
              >
                {salvando ? "Salvando..." : "Salvar entrevista"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}