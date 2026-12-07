'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from "@/components/headerCandidato/headerCandidato";
import './editarPerfil.css';
import { Plus, Upload, UserRound, X } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useCurriculoB2 } from '@/hooks/testeServiceHooksINFO';
import { useCurriculoB22 } from '@/hooks/testeServiceAtualizarHooksInfo';

export default function EditarPerfilPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const { usuario, loading: authLoading } = useAuth();
    const {
        InformacaoCandidato,
        listarCurriculoPorCandidatoViaInformacaoCandidato,
        atualizarInformacaoCandidato,
        dataNascimento,
        setDataNascimento,
        resumo,
        setResumo,
        telefone,
        setTelefone,
        endereco,
        setEndereco,
        habilidades,
        setHabilidades,
        loading,
        nome,
        setNome,
        email,
        setEmail,
        atualizarUsuarioSeAlterado
    } = useCurriculoB22();

    const [novaHabilidade, setNovaHabilidade] = useState('');
    const [nomeArquivoPdf, setNomeArquivoPdf] = useState('');

    useEffect(() => {
        if (!usuario?.usuarioId) return;
        listarCurriculoPorCandidatoViaInformacaoCandidato(usuario.usuarioId);
    }, [usuario?.usuarioId, listarCurriculoPorCandidatoViaInformacaoCandidato]);

    const handleAdicionarHabilidade = () => {
        const habilidadeLimpa = novaHabilidade.trim();
        if (!habilidadeLimpa) return;

        const jaExiste = habilidades.some(
            (item) => item.toLowerCase() === habilidadeLimpa.toLowerCase()
        );
        if (jaExiste) {
            setNovaHabilidade('');
            return;
        }

        setHabilidades((prev) => [...prev, habilidadeLimpa]);
        setNovaHabilidade('');
    };

    const handleRemoverHabilidade = (habilidadeParaRemover: string) => {
        setHabilidades((prev) =>
            prev.filter((item) => item !== habilidadeParaRemover)
        );
    };

    const handleSelecionarArquivo = (e: React.ChangeEvent<HTMLInputElement>) => {
        const arquivo = e.target.files?.[0];
        if (arquivo) {
            setNomeArquivoPdf(arquivo.name);
        }
    };

    const handleSalvar = async (e: React.FormEvent) => {
        e.preventDefault();
        if(usuario?.usuarioId == null)
            return
        const idParaAtualizar =
            InformacaoCandidato?.infoCandidatoId ?? usuario?.usuarioId;

        if (!idParaAtualizar) return;
        
        await atualizarUsuarioSeAlterado(usuario?.usuarioId);
        const atualizado = await atualizarInformacaoCandidato(idParaAtualizar);
        if (atualizado) {
            router.push('/perfil');
        }
    };

    if (authLoading) {
        return (
            <>
                <Header />
                <main className="containerEditarPerfilMain">
                    <div className="layoutGuide">
                        <p className="font-(family-name:--font-jost) text-lg">
                            Carregando informações...
                        </p>
                    </div>
                </main>
            </>
        );
    }

    return (
        <>
            <Header />
            <main className="containerEditarPerfilMain">
                <div className="layoutGuide">
                    {/* Seção de usuário */}
                    <section className="card secaoUsuario">
                        <div className="userCircle">
                            <UserRound size={40} color="#162456" />
                        </div>
                        <div className="flex flex-col min-w-0">
                            <h4 className="nomeUsuario">{usuario?.nome}</h4>
                            <p className="emailUsuario">{usuario?.email}</p>
                        </div>
                    </section>

                    {/* Dados pessoais e botões */}
                    <form onSubmit={handleSalvar} className="flex flex-col gap-6">
                        <section className="card flex flex-col gap-5">
                            <div className="flex flex-col gap-2">
                                <h1 className="subtituloDados">Dados Pessoais</h1>
                                <hr />
                            </div>

                            {/* Informações */}
                            <div className="flex flex-col gap-10">
                                <div className="flex flex-col gap-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-5">
                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="nome" className="info">Nome</label>
                                            <input
                  id="nome"
                  name="nome"
                  type="text"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  
                  className="inputPerfil"
                />
                                        </div>

                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="email" className="info">Email</label>
                                            <input
                  id="email"
                  name="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  
                  className="inputPerfil"
                  placeholder=""
                />
                                        </div>

                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="telefone" className="info">Telefone</label>
                                            <input
                                                id="telefone"
                                                name="telefone"
                                                type="tel"
                                                value={telefone}
                                                onChange={(e) => setTelefone(e.target.value)}
                                                placeholder="(11) 99999-9999"
                                                required
                                                className="inputPerfil"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="dataNascimento" className="info">Data de Nascimento</label>
                                            <input
                                                id="dataNascimento"
                                                name="dataNascimento"
                                                type="date"
                                                value={dataNascimento}
                                                onChange={(e) => setDataNascimento(e.target.value)}
                                                required
                                                className="inputPerfil"
                                            />
                                        </div>

                                        <div className="flex flex-col gap-1 min-w-0">
                                            <label htmlFor="localidade" className="info">Localidade</label>
                                            <input
                                                id="localidade"
                                                name="localidade"
                                                type="text"
                                                value={endereco}
                                                onChange={(e) => setEndereco(e.target.value)}
                                                placeholder="São Paulo - SP"
                                                className="inputPerfil"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-col gap-1">
                                        <label htmlFor="resumoProfissional" className="info">Resumo Profissional</label>
                                        <textarea
                                            id="resumoProfissional"
                                            name="resumoProfissional"
                                            value={resumo}
                                            onChange={(e) => setResumo(e.target.value)}
                                            placeholder="Insira seu resumo profissional, experiências anteriores ou links relevantes..."
                                            required
                                            className="textareaAuto"
                                        />
                                    </div>
                                </div>

                                {/* Seção de habilidades */}
                                <div className="flex flex-col gap-2">
                                    <label htmlFor="habilidade" className="info">Habilidades</label>
                                    <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-[60%]">
                                        <input
                                            id="habilidade"
                                            type="text"
                                            value={novaHabilidade}
                                            onChange={(e) => setNovaHabilidade(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    handleAdicionarHabilidade();
                                                }
                                            }}
                                            placeholder="Digite uma habilidade..."
                                            className="inputPerfil sm:flex-1"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleAdicionarHabilidade}
                                            className="botaoAdicionar h-10 sm:h-auto cursor-pointer"
                                        >
                                            <Plus size={18} />
                                            <span>Adicionar</span>
                                        </button>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-1">
                                        {habilidades.map((skill, index) => (
                                            <span
                                                key={`${skill}-${index}`}
                                                className="tagHabilidade"
                                            >
                                                <span>{skill}</span>
                                                <button
                                                    type="button"
                                                    onClick={() => handleRemoverHabilidade(skill)}
                                                    aria-label={`Remover ${skill}`}
                                                    className="hover:opacity-75 transition-opacity cursor-pointer"
                                                >
                                                    <X size={14} />
                                                </button>
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Currículo em PDF */}
                                <div className="flex flex-col gap-2">
                                    <label className="info">Currículo</label>
                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="application/pdf,.pdf"
                                        onChange={handleSelecionarArquivo}
                                        className="hidden"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="envioCurriculo"
                                    >
                                        <Upload size={18} className="shrink-0" />
                                        <span className="truncate">
                                            {nomeArquivoPdf || 'Anexar currículo em PDF'}
                                        </span>
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* Botões inferiores */}
                        <div className="flex flex-col sm:flex-row justify-end self-end gap-4 w-full sm:w-[45%]">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                disabled={loading}
                                className="botaoClaro w-full sm:w-[40%] cursor-pointer disabled:opacity-50"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                disabled={loading}
                                className="botaoEscuro w-full sm:w-[60%] cursor-pointer disabled:opacity-50"
                            >
                                {loading ? 'Salvando...' : 'Salvar'}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </>
    );
}