"use client";

import HeaderCandidato from "@/components/headerCandidato/headerCandidato";
import './perfil.css';
import { ArrowDownToLine, FileText, UserRound } from 'lucide-react';
import { useRouter } from "next/navigation";
import { usePerfilAWS } from "@/hooks/useCurriculoAWSService";

function formatarData(data?: string) {
    if (!data) return 'Não informado';
    const date = new Date(data);
    if (Number.isNaN(date.getTime())) return data;
    return date.toLocaleDateString('pt-BR', { timeZone: 'UTC' });
}

export default function PerfilPage() {
    const router = useRouter();
    const {
        usuario,
        informacaoCandidato,
        possuiCurriculo,
        nomeArquivoCurriculo,
        baixandoCurriculo,
        baixarCurriculo,
        carregando,
        erro,
    } = usePerfilAWS();

    const nome = usuario?.nome ?? 'Candidato';
    const email = usuario?.email ?? '';
    const idiomas = informacaoCandidato?.idioma?.map((item) => item.idioma).join(', ');
    const contatoBruto = informacaoCandidato?.contato as unknown;
    const contatos = Array.isArray(contatoBruto)
        ? contatoBruto
        : contatoBruto && typeof contatoBruto === 'object'
            ? Object.entries(contatoBruto).map(([tipo, valor]) => ({ tipo, valor: String(valor) }))
            : [];
    const formacoes = (informacaoCandidato?.formacaoAcademica ?? []) as Array<Record<string, any>>;
    const habilidadeBruta = informacaoCandidato?.habilidade as unknown;
    const habilidades = Array.isArray(habilidadeBruta) ? habilidadeBruta : [];

    return (
        <>
            <HeaderCandidato />
            <main className="containerPerfilMain">
                <div className="layoutGuide">
                    <section className="card secaoUsuario">
                        <div className="userCircle">
                            <UserRound size={40} color="#162456" />
                        </div>
                        <div className="flex flex-col min-w-0">
                            <h4 className="nomeUsuario">{nome}</h4>
                            <p className="emailUsuario">{email}</p>
                        </div>
                    </section>

                    <section className="card flex flex-col gap-5">
                        <div className="flex flex-col gap-2">
                            <h1 className="subtituloDados">Dados Pessoais</h1>
                            <hr />
                        </div>

                        {carregando ? (
                            <p className="font-(family-name:--font-jost) text-lg">Carregando perfil...</p>
                        ) : erro ? (
                            <p className="font-(family-name:--font-jost) text-lg text-red-600">{erro}</p>
                        ) : (
                            <div className="flex flex-col gap-10">
                                <div className='flex flex-col gap-5'>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
                                        <div className="flex flex-col min-w-0">
                                            <p className="info">Nome</p>
                                            <p className="font-(family-name:--font-jost) text-lg break-words">{nome}</p>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="info">Email</p>
                                            <p className="font-(family-name:--font-jost) text-lg break-all sm:break-normal">{email}</p>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="info">Telefone</p>
                                            <p className="font-(family-name:--font-jost) text-lg">{informacaoCandidato?.telefone || 'Não informado'}</p>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="info">Data de Nascimento</p>
                                            <p className="font-(family-name:--font-jost) text-lg">{formatarData(informacaoCandidato?.dataNascimento)}</p>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="info">Localidade</p>
                                            <p className="font-(family-name:--font-jost) text-lg break-words">{informacaoCandidato?.endereco || 'Não informado'}</p>
                                        </div>
                                        <div className="min-w-0">
                                            <p className="info">Idiomas</p>
                                            <p className="font-(family-name:--font-jost) text-lg break-words">{idiomas || 'Não informado'}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <p className="info">Resumo Profissional</p>
                                        <p className="font-(family-name:--font-jost) text-lg">{informacaoCandidato?.resumo || 'Não informado'}</p>
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Formação acadêmica</p>
                                        {formacoes.length === 0 ? (
                                            <p className="font-(family-name:--font-jost) text-lg text-gray-500">Não informado</p>
                                        ) : (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
                                                {formacoes.map((formacao, index) => {
                                                    const tituloFormacao = formacao.nomeDaEscolaridade ?? formacao.curso ?? formacao.nivel ?? 'Formação';
                                                    const periodo = formacao.dataInicio || formacao.dataEncerramento
                                                        ? `${formacao.dataInicio ?? ''} - ${formacao.dataEncerramento ?? ''}`
                                                        : formacao.ano_conclusao
                                                            ? `Conclusão: ${formacao.ano_conclusao}`
                                                            : '';

                                                    return (
                                                        <div key={`${tituloFormacao}-${index}`}>
                                                            <p className="font-(family-name:--font-jost) text-lg break-words">{tituloFormacao}</p>
                                                            <p className="font-(family-name:--font-jost) text-lg text-gray-500 break-words">{formacao.instituicao}</p>
                                                            {periodo && <p className="font-(family-name:--font-jost) text-sm text-gray-500 font-medium">{periodo}</p>}
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </div>
                                    <div className="min-w-0">
                                        <p className="info">Contatos</p>
                                        {contatos.length === 0 ? (
                                            <p className="font-(family-name:--font-jost) text-lg text-gray-500">Não informado</p>
                                        ) : (
                                            contatos.map((contato, index) => (
                                                <p key={`${contato.tipo}-${index}`} className="font-(family-name:--font-jost) text-lg break-words">
                                                    {contato.tipo} - {contato.valor}
                                                </p>
                                            ))
                                        )}
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <p className="info">Habilidades</p>
                                    <div className="flex flex-wrap gap-2">
                                        {habilidades.length === 0 ? (
                                            <p className="font-(family-name:--font-jost) text-lg text-gray-500">Não informado</p>
                                        ) : (
                                            habilidades.map((habilidade, index) => (
                                                <span key={`${habilidade}-${index}`} className="tagHabilidade">
                                                    {habilidade}
                                                </span>
                                            ))
                                        )}
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <p className="info">Currículo</p>
                                    {possuiCurriculo ? (
                                        <button
                                            type="button"
                                            onClick={baixarCurriculo}
                                            disabled={baixandoCurriculo}
                                            className="uploadCurriculo cursor-pointer disabled:opacity-60"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="bordaIcon">
                                                    <FileText color="#ffffff" size={22} />
                                                </div>
                                                <p className="truncate">
                                                    {baixandoCurriculo
                                                        ? 'Gerando link da AWS...'
                                                        : nomeArquivoCurriculo || 'Currículo cadastrado'}
                                                </p>
                                            </div>
                                            <ArrowDownToLine color="#162456" size={20} className="shrink-0" />
                                        </button>
                                    ) : (
                                        <p className="font-(family-name:--font-jost) text-lg text-gray-500">Nenhum currículo enviado</p>
                                    )}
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