import { useState } from "react";
import PageIntro from "../src/components/PageIntro.tsx";
import MetricChart from "../src/components/MetricChart.tsx";
import { useSummaryRange } from "../src/hooks/useSummary.ts";
import { useAppOutlet } from "../src/layout/outlet.ts";
import { formatSleepDuration } from "../src/helper.ts";

export default function TimelinePage() {
  const { openLog } = useAppOutlet();
  const [range, setRange] = useState(7);
  const { summary, sleep, hrv, error, loading } = useSummaryRange(range);

  const sleepByDate = new Map(
    sleep.map((night) => [night.calendarDate, night]),
  );

  const rows = summary.map((day) => {
    const night = sleepByDate.get(day.calendarDate);
    return {
      calendarDate: day.calendarDate,
      steps: day.steps,
      sleepSeconds: night?.sleepSeconds ?? null,
      restingHeartRate: day.restingHeartRate,
      avgStress: day.avgStress,
    };
  });

  const hrvPoints = hrv.map((day) => ({
    calendarDate: day.calendarDate,
    value: day.hrvValue,
  }));

  const stepPoints = rows.map((row) => ({
    calendarDate: row.calendarDate,
    value: row.steps,
  }));

  return (
    <>
      <PageIntro
        title="Health timeline"
        subtitle="Explore wearable metrics alongside your symptom records."
        action={
          <button
            type="button"
            className="rounded-[10px] bg-[var(--deep)] px-4 py-2.5 text-[13px] font-[650] text-white"
            onClick={openLog}
          >
            ＋ Log symptoms
          </button>
        }
      />
      <article className="mb-4 rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
        <h2 className="text-lg font-[680]">Daily comparison</h2>
        <p className="mt-1 text-xs text-[var(--muted)]">
          Step counts come from Garmin. Sleep, HRV, and headache values remain
          placeholders.
        </p>
        <div className="my-3 flex flex-wrap gap-1.5">
          {[7, 14, 30].map((value) => (
            <button
              key={value}
              type="button"
              className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-[650] ${
                range === value
                  ? "border-[#cfdfd3] bg-[var(--sage)] text-[var(--deep)]"
                  : "border-[var(--line)] bg-white text-[var(--muted)]"
              }`}
              onClick={() => setRange(value)}
            >
              {value} days
            </button>
          ))}
        </div>
        <MetricChart
          data={stepPoints}
          name="Steps"
          unit=""
          height={290}
          loading={loading}
        />
        {error ? (
          <p className="mt-2 text-xs text-[var(--muted)]">{error}</p>
        ) : null}
      </article>
      <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
        <h2 className="text-lg font-[680]">Recorded measurements</h2>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-left">
            <thead>
              <tr className="bg-[#f2f6f2] text-[11px] font-[650] text-[var(--muted)]">
                <th className="px-3 py-2.5">Date</th>
                <th className="px-3 py-2.5">Sleep (h)</th>
                <th className="px-3 py-2.5">HRV (ms)</th>
                <th className="px-3 py-2.5">Steps</th>
                <th className="px-3 py-2.5">Headache</th>
                <th className="px-3 py-2.5">Function</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-3 py-7 text-center text-[var(--muted)]"
                  >
                    Loading steps…
                  </td>
                </tr>
              ) : stepPoints?.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-3 py-7 text-center text-[var(--muted)]"
                  >
                    No recorded measurements for this range yet.
                  </td>
                </tr>
              ) : (
                [...rows].reverse().map((row) => (
                  <tr
                    key={row.calendarDate}
                    className="border-b border-[#e6ebe7] text-xs"
                  >
                    <td className="px-3 py-2.5">{row.calendarDate}</td>
                    <td className="px-3 py-2.5">
                      {formatSleepDuration(row.sleepSeconds)}
                    </td>
                    <td className="px-3 py-2.5">
                      {hrvPoints.find(
                        (point) => point.calendarDate === row.calendarDate,
                      )?.value ?? "—"}
                    </td>
                    <td className="px-3 py-2.5">
                      {row.steps?.toLocaleString() ?? "—"}
                    </td>
                    <td className="px-3 py-2.5">—</td>
                    <td className="px-3 py-2.5">—</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </article>
    </>
  );
}
