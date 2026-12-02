type CardRankingProps = {
	posicao?: number;
	nome?: string;
	nota?: number;
	compatibilidade?: number;
	selected?: boolean;
	onClick?: () => void;
};

export default function CardRanking({
	posicao = 1,
	nome = "Matheus Souza",
	nota = 94,
	compatibilidade = 91,
	selected = false,
	onClick,
}: CardRankingProps) {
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
			className={`flex border-1 rounded-lg p-4 items-center justify-between font-(family-name:--font-instrument-sans) ${
				selected
					? "bg-[#DCE7FB] border-[#5682D9]/60"
					: "bg-white border-gray-200 hover:bg-blue-50/40"
			}`}
		>
			<div className="flex gap-3.5 items-center min-w-0">
				<div className="flex items-center justify-center w-12 h-12 bg-blue-950 rounded-full text-xl text-white font-semibold">
					<p>{posicao}</p>
				</div>
				<div className="min-w-0">
					<p className="text-lg font-semibold text-blue-950">{nome}</p>
					<p className="text-sm font-medium text-gray-600">
						Nota: {nota}/100
					</p>
				</div>
			</div>

			<div className="flex items-center justify-center px-3.5 h-7 bg-[#5682D9] rounded-full text-sm text-white font-semibold">
				<p>{compatibilidade}%</p>
			</div>
		</article>
	);
}