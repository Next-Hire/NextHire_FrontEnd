type CardRankingProps = {
	posicao?: number;
	nome?: string;
	nota?: number | null;
	compatibilidade?: number | null;
	possuiAvaliacao?: boolean;
	selected?: boolean;
	onClick?: () => void;
};

export default function CardRanking({
	posicao = 1,
	nome = "",
	nota = null,
	compatibilidade = null,
	possuiAvaliacao = false,
	selected = false,
	onClick,
}: CardRankingProps) {
	const avaliado = possuiAvaliacao && nota !== null;
	console.log(nota)
	return (
		<article
			onClick={onClick}
			role="button"
			tabIndex={0}
			onKeyDown={(e) => {
				if (e.key === "Enter" || e.key === " ") {
					e.preventDefault();
					onClick?.();
				}
			}}
			className={`flex border-1 rounded-lg p-4 items-center justify-between cursor-pointer transition-colors font-(family-name:--font-instrument-sans) ${
				selected
					? "bg-[#DCE7FB] border-[#5682D9]/60"
					: "bg-white border-gray-200 hover:bg-blue-50/40"
			}`}
		>
			<div className="flex gap-3.5 items-center min-w-0">
				<div className="flex items-center justify-center w-12 h-12 shrink-0 bg-blue-950 rounded-full text-xl text-white font-semibold">
					<p>{posicao}</p>
				</div>
				<div className="min-w-0">
					<p className="text-lg font-semibold text-blue-950 truncate">{nome}</p>
					<p className="text-sm font-medium text-gray-600">
						{avaliado ? `Nota: ${nota}/100` : "Aguardando avaliação da IA"}
					</p>
				</div>
			</div>

			<div
				className={`flex items-center justify-center px-3.5 h-7 shrink-0 rounded-full text-sm font-semibold ${
					avaliado
						? "bg-[#5682D9] text-white"
						: "bg-gray-200 text-gray-600"
				}`}
			>
				<p>{avaliado && compatibilidade !== null ? `${compatibilidade}%` : "--"}</p>
			</div>
		</article>
	);
}