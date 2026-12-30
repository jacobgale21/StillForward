import PageIntro from "../src/components/PageIntro.tsx";
import { useSummaryRange } from "../src/hooks/useSummary.ts";

export default function ReportsPage() {
  const { summary, loading } = useSummaryRange(7);

  return (
    <>
      <PageIntro
        title="Share your health journey"
        subtitle="Prepare a concise, patient-reported summary to discuss at an appointment."
        action={
          <button
            type="button"
            className="rounded-[10px] bg-[var(--deep)] px-4 py-2.5 text-[13px] font-[650] text-white"
            onClick={() => window.print()}
          >
            Print / save PDF
          </button>
        }
      />
      <div className="mb-4 grid gap-4 min-[901px]:grid-cols-2">
        <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
          <h2 className="text-lg font-[680]">Symptom summary</h2>
          <div className="my-2 text-[27px] font-bold">—</div>
          <p className="text-[var(--muted)]">
            Average recorded headache severity
          </p>
        </article>
        <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
          <h2 className="text-lg font-[680]">Activity summary</h2>
          <div className="my-2 text-[27px] font-bold">
            {loading
              ? "…"
              : summary[0].steps === null
                ? "—"
                : summary[0].steps.toLocaleString()}
          </div>
          <p className="text-[var(--muted)]">Steps recorded today</p>
        </article>
      </div>
      <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
        <h2 className="text-lg font-[680]">Appointment overview</h2>
        <ul className="mt-4 list-none p-0 text-[13px]">
          {[
            "Recorded headache severity and daily functioning",
            "Sleep duration, overnight HRV, and activity summaries",
            "Recent symptom journal entries",
            "Questions for discussion: sleep consistency, daily functioning, and symptom fluctuations",
          ].map((item) => (
            <li key={item} className="border-b border-[var(--line)] py-2">
              <span className="mr-2 font-bold text-[var(--green)]">✓</span>
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-3 text-[11px] text-[var(--muted)]">
          This report summarizes observations, not a diagnosis or medical
          advice.
        </p>
      </article>
    </>
  );
}
