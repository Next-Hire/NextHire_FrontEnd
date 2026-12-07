type ScoreRingProps = {
  value: number | null;
  label: string;
  horizontal?: boolean;
};

export default function ScoreRing({
  value,
  label,
  horizontal = false,
}: ScoreRingProps) {
  const valorSeguro = value !== null ? Math.min(100, Math.max(0, value)) : 0;
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (valorSeguro / 100) * circumference;

  return (
    <div
      className={
        horizontal
          ? "flex items-center gap-3"
          : "flex flex-col items-center gap-2"
      }
    >
      <div className="relative flex items-center justify-center w-16 h-16">
        <svg className="w-16 h-16 -rotate-90" viewBox="0 0 64 64">
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="7"
          />
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="#5682D9"
            strokeWidth="7"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="butt"
          />
        </svg>
        <span className="absolute text-sm font-bold text-blue-950 font-(family-name:--font-instrument-sans)">
          {value !== null ? `${valorSeguro}%` : "--"}
        </span>
      </div>
      <span className="text-sm font-bold text-blue-950 font-(family-name:--font-instrument-sans)">
        {label}
      </span>
    </div>
  );
}