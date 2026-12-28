import type { ReactNode } from "react";

interface MetricCardProps {
  label: string;
  value: ReactNode;
  foot: ReactNode;
  icon: string;
  tone?: "sage" | "plum" | "gold";
}

const TONES = {
  sage: "bg-[var(--sage)] text-[var(--green)]",
  plum: "bg-[var(--purple)] text-[var(--plum)]",
  gold: "bg-[#f6efe4] text-[var(--gold)]",
};

export default function MetricCard({
  label,
  value,
  foot,
  icon,
  tone = "sage",
}: MetricCardProps) {
  return (
    <article className="min-w-0 rounded-[15px] border border-[var(--line)] bg-white p-4 shadow-[var(--shadow)]">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--muted)]">
        {label}
        <span
          className={`grid h-[30px] w-[30px] place-items-center rounded-[9px] text-[19px] ${TONES[tone]}`}
          aria-hidden="true"
        >
          {icon}
        </span>
      </div>
      <div className="mt-2.5 text-[30px] leading-none font-bold tracking-[-0.06em] tabular-nums">
        {value}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-1 text-[11px] text-[var(--muted)]">
        {foot}
      </div>
    </article>
  );
}
