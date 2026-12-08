"use client";

import { Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { DadosGraficoCandidatos } from "@/@types/Home";

interface GraficoCandidatosProps {
  dados: DadosGraficoCandidatos;
  loading?: boolean;
  erro?: boolean;
}

const chartConfig = {
  quantidade: {
    label: "Candidaturas",
  },
  analise: {
    label: "Em análise",
    color: "#1e3a8a",
  },
  avancaram: {
    label: "Avançaram",
    color: "#2563eb",
  },
  naoAvancaram: {
    label: "Não avançaram",
    color: "#9bc4fd",
  },
} satisfies ChartConfig;

export default function GraficoCandidatos({
  dados,
  loading = false,
  erro = false,
}: GraficoCandidatosProps) {
  if (loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-sm text-slate-500">
        Carregando dados de candidatos...
      </div>
    );
  }

  if (erro) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-sm text-red-600">
        Não foi possível carregar os dados de candidatos.
      </div>
    );
  }

  if (dados.total === 0) {
    return (
      <div className="flex min-h-[300px] flex-col items-center justify-center gap-2 text-sm text-slate-500">
        <span>Nenhuma candidatura encontrada.</span>
        <span className="text-xs">
          Os dados aparecerão quando houver candidatos vinculados a processos
          seletivos.
        </span>
      </div>
    );
  }

  const chartData = [
    {
      status: "analise",
      quantidade: dados.emAnalise,
      fill: "var(--color-analise)",
    },
    {
      status: "avancaram",
      quantidade: dados.avancaram,
      fill: "var(--color-avancaram)",
    },
    {
      status: "naoAvancaram",
      quantidade: dados.naoAvancaram,
      fill: "var(--color-naoAvancaram)",
    },
  ].filter((item) => item.quantidade > 0);

  return (
    <div className="w-full">
      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square max-h-[340px] w-full"
      >
        <PieChart>
          <ChartTooltip
            content={<ChartTooltipContent nameKey="status" hideLabel />}
          />
          <Pie
            data={chartData}
            dataKey="quantidade"
            nameKey="status"
            outerRadius={105}
            labelLine={false}
            label={({ cx, cy, midAngle, outerRadius, payload }) => {
              if (!payload.quantidade || midAngle === undefined) return null;

              const RADIAN = Math.PI / 180;
              const radius = outerRadius + 18;
              const x = cx + radius * Math.cos(-midAngle * RADIAN);
              const y = cy + radius * Math.sin(-midAngle * RADIAN);

              return (
                <text
                  x={x}
                  y={y}
                  fill="#172554"
                  textAnchor={x > cx ? "start" : "end"}
                  dominantBaseline="central"
                  fontSize={16}
                  fontWeight={700}
                >
                  {payload.quantidade}
                </text>
              );
            }}
          />
          <ChartLegend
            content={
              <ChartLegendContent
                nameKey="status"
                className="pt-2 flex-wrap gap-4 justify-center text-sm"
              />
            }
          />
        </PieChart>
      </ChartContainer>
      <p className="-mt-2 text-center text-xs text-slate-500">
        Contagem de vínculos candidato/processo seletivo
      </p>
    </div>
  );
}
