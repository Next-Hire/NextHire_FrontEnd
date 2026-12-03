'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/header/header';
import './editarPerfil.css';
import { Upload, UserRound } from 'lucide-react';

export default function EditarPerfilPage() {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const [nomeCompleto, setNomeCompleto] = useState('Fulano da Silva');
    const [email, setEmail] = useState('Fulano@gmail.com');
    const [telefone, setTelefone] = useState('(11) 99999-9999');
    const [dataNascimento, setDataNascimento] = useState('2000-01-01');
    const [localidade, setLocalidade] = useState('São Paulo');
    const [resumoProfissional, setResumoProfissional] = useState('');
    const [nomeArquivoPdf, setNomeArquivoPdf] = useState<string>('');

    const handleSelecionarArquivo = (e: React.ChangeEvent<HTMLInputElement>) => {
        const arquivo = e.target.files?.[0];
        if (arquivo) {
            setNomeArquivoPdf(arquivo.name);
        }
    };

    const handleSalvar = (e: React.FormEvent) => {
        e.preventDefault();
        router.back();
    };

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
                        <div className="flex flex-col">
                            <h4 className="nomeUsuario">{nomeCompleto}</h4>
                            <p className="emailUsuario">{email}</p>
                        </div>
                    </section>

                    {/* Dados pessoais e botões */}
                    <form onSubmit={handleSalvar} className="flex flex-col gap-6">
                        <section className="card flex flex-col gap-5">
                            <div className="flex flex-col gap-2">
                                <h1 className="subtituloDados">Dados Pessoais</h1>
                                <hr />
                            </div>

                            <div className="flex flex-col">
                                <label htmlFor="nome" className="label">Nome</label>
                                <input
                                    id="nome"
                                    type="text"
                                    value={nomeCompleto}
                                    onChange={(e) => setNomeCompleto(e.target.value)}
                                    placeholder="Fulano da Silva"
                                    className="input"
                                />
                            </div>

                            <div className="flex flex-col">
                                <label htmlFor="email" className="label">Email</label>
                                <input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Fulano@gmail.com"
                                    className="input"
                                />
                            </div>

                            <div className="flex flex-col">
                                <label htmlFor="telefone" className="label">Telefone</label>
                                <input
                                    id="telefone"
                                    type="tel"
                                    value={telefone}
                                    onChange={(e) => setTelefone(e.target.value)}
                                    placeholder="(11) 99999-9999"
                                    className="input"
                                />
                            </div>

                            <div className="flex flex-col">
                                <label htmlFor="dataNascimento" className="label">Data de Nascimento</label>
                                <input
                                    id="dataNascimento"
                                    type="date"
                                    value={dataNascimento}
                                    onChange={(e) => setDataNascimento(e.target.value)}
                                    className="input"
                                />
                            </div>

                            <div className="flex gap-5">
                                <div className="flex flex-col">
                                    <label htmlFor="cidade" className="label">Localidade</label>
                                    <input
                                        id="cidade"
                                        type="text"
                                        value={localidade}
                                        onChange={(e) => setLocalidade(e.target.value)}
                                        placeholder="São Paulo"
                                        className="input"
                                    />
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <label htmlFor="resumoProfissional" className="label">Resumo Profissional</label>
                                <textarea
                                    id="resumoProfissional"
                                    rows={4}
                                    value={resumoProfissional}
                                    onChange={(e) => setResumoProfissional(e.target.value)}
                                    placeholder="Insira seu resumo profissional, experiências anteriores ou links relevantes..."
                                    className="input h-auto py-2 resize-y"
                                />
                            </div>

                            <div className="flex flex-col gap-2">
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
                                    className="w-full py-3 px-4 rounded-md border border-dashed border-blue-950/60 bg-blue-50/40 text-blue-950 font-(family-name:--font-jost) text-sm flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors cursor-pointer"
                                >
                                    <Upload size={18} />
                                    <span>{nomeArquivoPdf || 'Anexar currículo em PDF'}</span>
                                </button>
                            </div>
                        </section>

                        {/* Botões inferiores */}
                        <div className="flex justify-end gap-4">
                            <button
                                type="button"
                                onClick={() => router.back()}
                                className="botaoClaro w-40 cursor-pointer"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                className="botaoEscuro w-40 cursor-pointer"
                            >
                                Salvar
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </>
    );
}