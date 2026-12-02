'use client';

import { useState } from "react";
import Header from "@/components/header/header";
import { ArrowUp, CalendarCheck2, CalendarDays } from 'lucide-react';
import './home.css';
import CardAgendaHome from "@/components/cardAgendaHome/cardAgendaHome";
import MiniCalendarioHome from "@/components/calendario/miniCalendarioHome";
import GraficoCandidatos from "@/components/graficos/graficoCandidatos";
import GraficoVagas from "@/components/graficos/graficoVagas";
import { useHome, ID_GERAL, OPCOES_PERIODO } from "@/hooks/useHome";

import {
	SelectRoot,
	SelectTrigger,
	SelectValue,
	SelectPortal,
	SelectPositioner,
	SelectPopup,
	SelectItem,
} from '@/components/select/select';

export default function Home() {
	const {
		entrevistasHoje,
		entrevistasCalendario,
		dadosGraficoCandidatos,
		erroCandidatos,
		setor,
		dadosGraficoVagas,
		periodo,
		setPeriodo,
		totalVagas,
		totalProcessos,
		totalEntrevistas,
		totalEntrevistasHoje,
		loading,
	} = useHome();

	// --- Filtro de setores (multi-seleção). Os valores são ids: "geral" ou o setorOcupacaoId. ---
	const [setoresSelecionados, setSetoresSelecionados] = useState<string[]>([ID_GERAL]);

	const opcoesSetores = [
		{ value: ID_GERAL, label: 'Geral' },
		...setor.map((item) => ({
			value: String(item.setorOcupacaoId),
			label: item.nomeSetor,
		})),
	];

	const handleMudarSetores = (novosValores: string[]) => {
		// Nada marcado volta para "Geral"
		if (novosValores.length === 0) {
			setSetoresSelecionados([ID_GERAL]);
			return;
		}

		// Clicar em "Geral" limpa os setores; clicar em um setor tira o "Geral"
		const clicouEmGeral = !setoresSelecionados.includes(ID_GERAL) && novosValores.includes(ID_GERAL);

		setSetoresSelecionados(
			clicouEmGeral ? [ID_GERAL] : novosValores.filter((v) => v !== ID_GERAL)
		);
	};

	const dadosFiltrados = dadosGraficoVagas.filter((linha) =>
		setoresSelecionados.includes(linha.id)
	);

	const rotuloSetores = (valores: string[]) => {
		if (!valores || valores.length === 0 || valores.includes(ID_GERAL)) {
			return 'Geral';
		}
		if (valores.length === setor.length) {
			return 'Todos os setores';
		}
		return valores
			.map((id) => opcoesSetores.find((opcao) => opcao.value === id)?.label)
			.filter(Boolean)
			.join(', ');
	};

	return (
		<>
			<Header />
			<main className='containerMain'>
				<div className='layoutGuide'>

					<div className='saudacao card'>
						<div className='flex items-end gap-[1%]'>
							<h1>Olá!</h1>
							<p>Aqui está sua visão operacional completa para hoje.</p>
						</div>
						<div className='flex flex-col'>
							{/* Filtro de período: afeta KPIs e gráfico de vagas */}
							<SelectRoot
								value={periodo}
								onValueChange={(valor) => {
									if (valor) setPeriodo(valor);
								}}
							>
								<SelectTrigger>
									<SelectValue placeholder='Data'>
										{(valor: string | null) =>
											OPCOES_PERIODO.find((opcao) => opcao.value === valor)?.label ?? 'Data'
										}
									</SelectValue>
								</SelectTrigger>

								<SelectPortal>
									<SelectPositioner>
										<SelectPopup>
											{OPCOES_PERIODO.map((opcao) => (
												<SelectItem key={opcao.value} value={opcao.value}>
													{opcao.label}
												</SelectItem>
											))}
										</SelectPopup>
									</SelectPositioner>
								</SelectPortal>
							</SelectRoot>
						</div>
					</div>

					{/* Seção 1 - Gráfico candidatos e agenda entrevistas */}
					<section className='graficoCandidatosAgenda'>
						<article className='card'>
							<h3>Visão geral de candidaturas</h3>
							<GraficoCandidatos
								dados={dadosGraficoCandidatos}
								loading={loading}
								erro={erroCandidatos}
							/>
						</article>

						<article className='card h-min'>
							<div className='topoAgenda'>
								<div>
									<CalendarDays size={28} />
								</div>
								<div className='flex gap-1'>
									<h3>Entrevistas -</h3>
									<h3>Hoje</h3>
								</div>
							</div>

							{loading ? (
								<p className='text-sm text-gray-500 py-4'>Carregando agenda...</p>
							) : entrevistasHoje.length === 0 ? (
								<p className='text-sm text-gray-500 py-4'>Nenhuma entrevista marcada para hoje.</p>
							) : (
								entrevistasHoje.map((entrevista) => (
									<CardAgendaHome
										key={entrevista.entrevistaId}
										entrevista={entrevista}
									/>
								))
							)}
						</article>
					</section>

					{/* Seção 2 - Gráfico vagas e kpi */}
					<section className='vagasKpi flex gap-[4%]'>
						<article className='card flex-1 flex flex-col gap-4'>
							<div className='relative flex items-center justify-center w-full px-4 min-h-10'>
								<h3>Visão Geral de vagas</h3>

								<div className='absolute right-4'>
									<SelectRoot
										multiple
										value={setoresSelecionados}
										onValueChange={handleMudarSetores}
									>
										<SelectTrigger>
											<SelectValue placeholder='Setores'>
												{rotuloSetores}
											</SelectValue>
										</SelectTrigger>

										<SelectPortal>
											<SelectPositioner>
												<SelectPopup className='max-h-72 overflow-y-auto'>
													{loading ? (
														<SelectItem value="carregando" disabled>
															Carregando setores...
														</SelectItem>
													) : setor.length === 0 ? (
														<SelectItem value="vazio" disabled>
															Nenhum setor encontrado
														</SelectItem>
													) : (
														opcoesSetores.map((item) => (
															<SelectItem key={item.value} value={item.value}>
																{item.label}
															</SelectItem>
														))
													)}
												</SelectPopup>
											</SelectPositioner>
										</SelectPortal>
									</SelectRoot>
								</div>
							</div>

							<GraficoVagas dados={dadosFiltrados} />
						</article>

						{/* Kpis */}
						<div className='estatisticas flex flex-col gap-[6%]'>
							<article className='card flex items-center justify-center'>
								<div>
									<h2>{loading ? "..." : totalVagas}</h2>
								</div>
								<div className='textosCardEstatisticas'>
									<h3>Vagas abertas</h3>
									<div className='comparacao'>
										<div className='destaqueComparacao'>
											<ArrowUp size={18} />
											<p>+3</p>
										</div>
										<p>vs. mês passado</p>
									</div>
								</div>
							</article>

							<article className='card flex items-center justify-center'>
								<div>
									<h2>{loading ? "..." : totalProcessos}</h2>
								</div>
								<div className='textosCardEstatisticas'>
									<h3>Processos em andamento</h3>
									<div className='comparacao'>
										<div className='destaqueComparacao'>
											<ArrowUp size={18} />
											<p>+3</p>
										</div>
										<p>concluídos nesse mês</p>
									</div>
								</div>
							</article>

							<article className='card flex items-center justify-center'>
								<div>
									<h2>{loading ? "..." : totalEntrevistas}</h2>
								</div>
								<div className='textosCardEstatisticas'>
									<h3>Entrevistas marcadas</h3>
									<div className='comparacao'>
										<div className='destaqueComparacao gap-1'>
											<CalendarCheck2 size={18} />
											<p>{loading ? "..." : totalEntrevistasHoje}</p>
										</div>
										<p>marcadas hoje</p>
									</div>
								</div>
							</article>
						</div>
					</section>

					{/* Seção 3 - Calendário */}
					<section className='calendario'>
						<article className='card flex flex-col'>
							<h3>Calendário de entrevistas</h3>
							<MiniCalendarioHome entrevistas={entrevistasCalendario} loading={loading} />
						</article>
					</section>

				</div>
			</main>
		</>
	);
}