"use client";

import Header from "@/components/header/header";
import "./perfil.css";
import { ArrowDownToLine, FileText, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { formatarDataNascimento } from "@/utils/dataUtils";
import { usePerfilCandidato } from "@/hooks/usePerfilCandidato";
import Link from "next/link";
import { usePerfilAWS } from "@/hooks/useCurriculoAWSService";

const MESES_PARA_NUMERO: Record<string, string> = {
    jan: "01",
    fev: "02",
    feb: "02",
    mar: "03",
    abr: "04",
    apr: "04",
    mai: "05",
    may: "05",
    jun: "06",
    jul: "07",
    ago: "08",
    aug: "08",
    set: "09",
    sep: "09",
    out: "10",
    oct: "10",
    nov: "11",
    dez: "12",
    dec: "12",
};

function formatarMesAno(valor?: string): string {
    if (!valor) return "";
    const limpo = valor.trim();

    if (/^\d{4}-\d{2}-\d{2}$/.test(limpo)) {
        const [ano, mes] = limpo.split("-");
        return `${mes}/${ano}`;
    }


    //regex maluco 
    const matchMesAno = limpo.match(/^([a-zA-ZçÇ]{3,})\s*[/\-\s]\s*(\d{4})$/);
    if (matchMesAno) {
        const mesChave = matchMesAno[1].slice(0, 3).toLowerCase();
        const mesNum = MESES_PARA_NUMERO[mesChave];
        if (mesNum) return `${mesNum}/${matchMesAno[2]}`;
    }

    return limpo;
}

function formatarHrefContato(valor: string): string {
    const limpo = valor.trim();
    if (limpo.startsWith("http://") || limpo.startsWith("https://")) return limpo;
    if (limpo.includes("@")) return `mailto:${limpo}`;
    return `https://${limpo}`;
}

export default function PerfilPage() {
    const router = useRouter();
    const {
        usuario,
        informacaoCandidato,
        possuiCurriculo,
        carregando,
        erro,
    } = usePerfilCandidato();

    const {baixandoCurriculo, baixarCurriculo, nomeArquivoCurriculo} = usePerfilAWS()

    const dataNascimentoFormatada =
        informacaoCandidato?.dataNascimento &&
        informacaoCandidato.dataNascimento !== "1900-01-01"
            ? formatarDataNascimento(informacaoCandidato.dataNascimento)
            : "Não informada";

    const idiomasFormatados =
        informacaoCandidato?.idioma && informacaoCandidato.idioma.length > 0
            ? informacaoCandidato.idioma
                  .map((item) =>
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
                            <h4 className="nomeUsuario">{usuario?.nome}</h4>
                            <p className="emailUsuario">{usuario?.email}</p>
                        </div>
                    </section>

                    {erro && (
                        <section className="card">
                            <p className="text-red-600 text-sm">{erro}</p>
                        </section>
                    )}

                    <section className="card flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <h1 className="subtituloDados">Dados Pessoais</h1>
                            <hr />
                        </div>

                        {/* Seção de informações */}
                        {carregando ? (
                            <p className="font-(family-name:--font-jost) text-lg text-gray-500">
                                Carregando informações...
                            </p>
                        ) : (
                            <div className="flex flex-col gap-10">
                                <div className="flex flex-col gap-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
                                        <div className="flex flex-col min-w-0">
                                            <p className="info">Nome</p>
                                            <p className="font-(family-name:--font-jost) text-lg break-words">
                                                {usuario?.nome || "Não informado"}
                                            </p>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="info">Email</p>
                                            <p className="font-(family-name:--font-jost) text-lg break-all sm:break-normal">
                                                {usuario?.email || "Não informado"}
                                            </p>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="info">Telefone</p>
                                            <p className="font-(family-name:--font-jost) text-lg">
                                                {informacaoCandidato?.telefone || "Não informado"}
                                            </p>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="info">Data de Nascimento</p>
                                            <p className="font-(family-name:--font-jost) text-lg">
                                                {dataNascimentoFormatada}
                                            </p>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="info">Localidade</p>
                                            <p className="font-(family-name:--font-jost) text-lg break-words">
                                                {informacaoCandidato?.endereco || "Não informada"}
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
                                        <p className="font-(family-name:--font-jost) text-lg break-words">
                                            {informacaoCandidato?.resumo || "Não informado"}
                                        </p>
                                    </div>

                                    <div className="min-w-0">
                                        <p className="info">Formação acadêmica</p>
                                        {informacaoCandidato?.formacaoAcademica &&
                                        informacaoCandidato.formacaoAcademica.length > 0 ? (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
                                                {informacaoCandidato.formacaoAcademica.map(
                                                    (formacao, index) => {
                                                        const inicio = formatarMesAno(
                                                            formacao.dataInicio
                                                        );
                                                        const fim = formatarMesAno(
                                                            formacao.dataEncerramento
                                                        );
                                                        const periodo =
                                                            inicio && fim
                                                                ? `${inicio} - ${fim}`
                                                                : inicio || fim;

                                                        return (
                                                            <div
                                                                key={`${formacao.nomeDaEscolaridade}-${index}`}
                                                            >
                                                                <p className="font-(family-name:--font-jost) text-lg break-words">
                                                                    {formacao.nomeDaEscolaridade}
                                                                </p>
                                                                <p className="font-(family-name:--font-jost) text-lg text-gray-500 break-words">
                                                                    {formacao.instituicao}
                                                                </p>
                                                                {periodo && (
                                                                    <p className="font-(family-name:--font-jost) text-sm text-gray-500 font-medium">
                                                                        {periodo}
                                                                    </p>
                                                                )}
                                                            </div>
                                                        );
                                                    }
                                                )}
                                            </div>
                                        ) : (
                                            <p className="font-(family-name:--font-jost) text-lg text-gray-500">
                                                Nenhuma formação acadêmica informada.
                                            </p>
                                        )}
                                    </div>

                                    <div className="min-w-0">
                                        <p className="info">Contatos</p>
                                        {informacaoCandidato?.contato &&
                                        informacaoCandidato.contato.length > 0 ? (
                                            informacaoCandidato.contato.map((item, index) => (
                                                <p
                                                    key={`${item.tipo}-${index}`}
                                                    className="font-(family-name:--font-jost) text-lg break-words"
                                                >
                                                    {item.tipo} -{" "}
                                                    <Link
                                                        href={formatarHrefContato(item.valor)}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="underline hover:opacity-80"
                                                    >
                                                        {item.valor}
                                                    </Link>
                                                </p>
                                            ))
                                        ) : (
                                            <p className="font-(family-name:--font-jost) text-lg text-gray-500">
                                                Nenhum contato adicional informado.
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <p className="info">Habilidades</p>
                                    <div className="flex flex-wrap gap-2">
                                        {informacaoCandidato?.habilidade &&
                                        informacaoCandidato.habilidade.length > 0 ? (
                                            informacaoCandidato.habilidade.map((skill) => (
                                                <span className="tagHabilidade" key={skill}>
                                                    {skill}
                                                </span>
                                            ))
                                        ) : (
                                            <p className="font-(family-name:--font-jost) text-lg text-gray-500">
                                                Nenhuma habilidade cadastrada.
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <p className="info">Currículo</p>
                                    <div
                                        role={possuiCurriculo ? "button" : undefined}
                                        tabIndex={possuiCurriculo ? 0 : undefined}
                                        onClick={possuiCurriculo ? baixarCurriculo : undefined}
                                        onKeyDown={(e) => {
                                            if (
                                                possuiCurriculo &&
                                                (e.key === "Enter" || e.key === " ")
                                            ) {
                                                e.preventDefault();
                                                baixarCurriculo();
                                            }
                                        }}
                                        className={`uploadCurriculo ${
                                            possuiCurriculo
                                                ? "cursor-pointer hover:opacity-90 transition-opacity"
                                                : "opacity-60"
                                        }`}
                                    >
                                        <div className="flex items-center gap-3 min-w-0">
                                            <div className="bordaIcon">
                                                <FileText color="#ffffff" size={22} />
                                            </div>
                                            <p className="truncate">
                                                {!possuiCurriculo
                                                    ? "Nenhum currículo anexado"
                                                    : baixandoCurriculo
                                                    ? "Baixando currículo..."
                                                    : nomeArquivoCurriculo}
                                            </p>
                                        </div>
                                        {possuiCurriculo && (
                                            <ArrowDownToLine
                                                color="#162456"
                                                size={20}
                                                className="shrink-0"
                                            />
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}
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