import { Link } from "react-router";
import PageIntro from "../src/components/PageIntro.tsx";

const METRICS = ["Sleep duration", "Overnight HRV", "Daily steps", "Prior-day stress"];

export default function PatternsPage() {
  return (
    <>
      <PageIntro
        title="Pattern explorer"
        subtitle="Investigate personal associations between wearable metrics and symptom severity."
        action={
          <Link
            to="/timeline"
            className="rounded-[10px] border border-[var(--line)] bg-white px-4 py-2.5 text-[13px] font-[650] text-[var(--deep)]"
          >
            View source data →
          </Link>
        }
      />
      <div className="mb-4 rounded-[11px] border border-[#dce7dd] bg-[#f0f5ef] px-3 py-2.5 text-xs text-[var(--muted)]">
        Correlations will appear after symptom check-ins and more Garmin metrics are stored.
      </div>
      <div className="grid gap-4 min-[901px]:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]">
        <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
          <h2 className="text-lg font-[680]">Lagged associations</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">Pearson correlation with daily headache severity.</p>
          {METRICS.map((label) => (
            <div key={label} className="my-3">
              <div className="mb-1 flex justify-between text-xs">
                <span>{label}</span>
                <strong>—</strong>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#edf1ed]">
                <div className="h-2 w-0 rounded-full bg-[#82a890]" />
              </div>
            </div>
          ))}
        </article>
        <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
          <h2 className="text-lg font-[680]">Explore the relationship</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">Sleep duration vs later headache severity.</p>
          <div className="mt-4 grid h-[250px] place-items-center rounded-xl border border-dashed border-[var(--line)] text-sm text-[var(--muted)]">
            No paired observations yet.
          </div>
        </article>
      </div>
    </>
  );
}
