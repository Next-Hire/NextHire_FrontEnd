"use client";

import Header from "@/components/headerCandidato/headerCandidato";
import "./perfil.css"
import { ArrowDownToLine, FileText, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { UsePerfilCandidato } from "@/hooks/usePerfilCandidatoService";
import { useAuth } from "@/context/AuthContext";
import {
  ContatoDTO,
  FormacaoAcademicaDTO,
  IdiomaItemDTO,
} from "@/@types/infoCandidatoTypes";

export default function PerfilPage() {
  const router = useRouter();
  const { usuario } = useAuth();
  const {
    InformacaoCandidato,
    listarCurriculoPorCandidatoViaInformacaoCandidato,
  } = UsePerfilCandidato();

  const usuarioId = 11;

  useEffect(() => {
    listarCurriculoPorCandidatoViaInformacaoCandidato(usuarioId);
  }, [listarCurriculoPorCandidatoViaInformacaoCandidato, usuarioId]);

  const formatarData = (dataStr?: string) => {
    if (!dataStr) return "Não informado";
    const data = new Date(`${dataStr.split("T")[0]}T00:00:00`);
    return isNaN(data.getTime()) ? dataStr : data.toLocaleDateString("pt-BR");
  };

  // Normaliza contatos caso venham como array de ContatoDTO, objeto único ou objeto chave-valor
  const listaContatos: ContatoDTO[] = (() => {
    const raw = InformacaoCandidato?.contato;
    if (!raw) return [];
    if (Array.isArray(raw)) return raw;
    if (typeof raw === "object" && "tipo" in raw && "valor" in raw) {
      return [raw as ContatoDTO];
    }
    if (typeof raw === "object") {
      return Object.entries(raw)
        .filter(([, valor]) => Boolean(valor))
        .map(([tipo, valor]) => ({ tipo, valor: String(valor) }));
    }
    return [];
  })();

  const idiomasFormatados = InformacaoCandidato?.idioma?.length
    ? InformacaoCandidato.idioma
        .map((item: IdiomaItemDTO) =>
          item.nivel ? `${item.idioma} (${item.nivel})` : item.idioma
        )
        .join(", ")
    : "Não informado";

  return (
    <>
      <Header />
      <main className="containerPerfilMain">
        <div className="layoutGuide">
          {/* Seção de usuario */}
          <section className="card secaoUsuario">
            <div className="userCircle">
              <UserRound size={40} color="#162456" />
            </div>
            <div className="flex flex-col min-w-0">
              <h4 className="nomeUsuario">
                {usuario?.nome || InformacaoCandidato?.nomeCandidato}
              </h4>
              <p className="emailUsuario">
                {usuario?.email || InformacaoCandidato?.emailCandidato}
              </p>
            </div>
          </section>

          <section className="card flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <h1 className="subtituloDados">Dados Pessoais</h1>
              <hr />
            </div>

            {/* Seção de informações */}
            <div className="flex flex-col gap-10">
              <div className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
                  <div className="flex flex-col min-w-0">
                    <p className="info">Nome</p>
                    <p className="font-(family-name:--font-jost) text-lg break-words">
                      {usuario?.nome || InformacaoCandidato?.nomeCandidato}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="info">Email</p>
                    <p className="font-(family-name:--font-jost) text-lg break-all sm:break-normal">
                      {usuario?.email || InformacaoCandidato?.emailCandidato}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="info">Telefone</p>
                    <p className="font-(family-name:--font-jost) text-lg">
                      {InformacaoCandidato?.telefone || "Não informado"}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="info">Data de Nascimento</p>
                    <p className="font-(family-name:--font-jost) text-lg">
                      {formatarData(InformacaoCandidato?.dataNascimento)}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="info">Localidade</p>
                    <p className="font-(family-name:--font-jost) text-lg break-words">
                      {InformacaoCandidato?.endereco || "Não informado"}
                    </p>
                  </div>
                  <div className="min-w-0">
                    <p className="info">Idiomas</p>
                    <p className="font-(family-name:--font-jost) text-lg break-words">
                      {idiomasFormatados}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="info">Resumo Profissional</p>
                  <p className="font-(family-name:--font-jost) text-lg">
                    {InformacaoCandidato?.resumo || "Não informado"}
                  </p>
                </div>

                <div className="min-w-0">
  <p className="info">Formação acadêmica</p>
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
    {InformacaoCandidato?.formacaoAcademica?.map(
      (formacao: FormacaoAcademicaDTO, index: number) => (
        <div key={`${formacao.instituicao}-${index}`}>
          <p className="font-(family-name:--font-jost) text-lg break-words">
            {formacao.nomeDaEscolaridade}
          </p>
          <p className="font-(family-name:--font-jost) text-lg text-gray-500 break-words">
            {formacao.instituicao}
          </p>
          <p className="font-(family-name:--font-jost) text-sm text-gray-500 font-medium">
            {formacao.dataInicio} - {formacao.dataEncerramento}
          </p>
        </div>



        
      )
    )}
  </div>
</div>

                <div className="min-w-0">
                  <p className="info">Contatos</p>
                  {listaContatos.map((item: ContatoDTO, index: number) => (
                    <p
                      key={`${item.tipo}-${index}`}
                      className="font-(family-name:--font-jost) text-lg break-words"
                    >
                      {item.tipo} - {item.valor}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="info">Habilidades</p>
                <div className="flex flex-wrap gap-2">
                  {InformacaoCandidato?.habilidade?.map(
                    (habilidade: string, index: number) => (
                      <span
                        className="tagHabilidade"
                        key={`${habilidade}-${index}`}
                      >
                        {habilidade}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <p className="info">Currículo</p>
                <div className="uploadCurriculo">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="bordaIcon">
                      <FileText color="#ffffff" size={22} />
                    </div>
                    <p className="truncate">Curriculo.PDF</p>
                  </div>
                  <ArrowDownToLine
                    color="#162456"
                    size={20}
                    className="shrink-0"
                  />
                </div>
              </div>
            </div>
          </section>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => router.push("/editar-perfil")}
              className="botaoEscuro w-full sm:w-[30%] cursor-pointer"
            >
              Editar
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
