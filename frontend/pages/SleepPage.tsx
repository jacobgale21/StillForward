import { Link } from "react-router";
import MetricCard from "../src/components/MetricCard.tsx";
import PageIntro from "../src/components/PageIntro.tsx";
import { useTodaySummary } from "../src/hooks/useSummary.ts";
import { formatSleepDuration } from "../src/helper.ts";
import { useSummaryRange } from "../src/hooks/useSummary.ts";
import { useState } from "react";
import MetricChart from "../src/components/MetricChart.tsx";
export default function SleepPage() {
  const [range, setRange] = useState(7);
  const history = useSummaryRange(range);
  const sleepHistory = history.sleep;
  const {
    sleep,
    hrv,
    error: sleepError,
    loading: sleepLoading,
  } = useTodaySummary();
  const sleepStages = [
    { label: "Deep", seconds: sleep?.deepSleepSeconds ?? null },
    { label: "Light", seconds: sleep?.lightSleepSeconds ?? null },
    { label: "REM", seconds: sleep?.remSleepSeconds ?? null },
    { label: "Awake", seconds: sleep?.awakeCount ?? null },
  ];
  const sleepPoints = sleepHistory?.map((day) => ({
    calendarDate: day.calendarDate,
    value: day.sleepSeconds === null ? null : day.sleepSeconds / 3600,
  }));
  if (sleepLoading) {
    return (
      <>
        <PageIntro
          title="Sleep & recovery"
          subtitle="Explore how your nights vary over time."
        />
        <div className="grid h-[280px] place-items-center rounded-[18px] border border-dashed border-[var(--line)] bg-white text-sm text-[var(--muted)]">
          Loading sleep…
        </div>
      </>
    );
  }
  if (sleepError) {
    return (
      <>
        <PageIntro
          title="Sleep & recovery"
          subtitle="Explore how your nights vary over time."
        />
        <div className="grid h-[280px] place-items-center rounded-[18px] border border-dashed border-[var(--line)] bg-white px-6 text-center text-sm text-[var(--muted)]">
          {sleepError}
        </div>
      </>
    );
  }
  return (
    <>
      <PageIntro
        title="Sleep & recovery"
        subtitle="Explore how your nights vary over time."
        action={
          <Link
            to="/timeline"
            className="rounded-[10px] border border-[var(--line)] bg-white px-4 py-2.5 text-[13px] font-[650] text-[var(--deep)]"
          >
            Compare symptoms →
          </Link>
        }
      />
      <div className="mb-5 grid grid-cols-2 gap-3.5 min-[901px]:grid-cols-5">
        <MetricCard
          label="Sleep duration"
          value={
            sleep?.sleepSeconds === null
              ? "—"
              : formatSleepDuration(sleep?.sleepSeconds ?? 0)
          }
          foot="Last night"
          icon="☾"
        />
        <MetricCard
          label="Sleep score"
          value={sleep?.overallSleepQuality ?? "—"}
          foot="Wearable estimate"
          icon="☾"
        />
        <MetricCard
          label="Average Sleep Stress"
          value={sleep?.avgSleepStress ?? "—"}
          foot="Last night"
          icon="∿"
        />
        <MetricCard
          label="Awake Count"
          value={sleep?.awakeCount ?? "—"}
          foot="Recorded sleep window"
          icon="☾"
        />
        <MetricCard
          label="HRV"
          value={hrv?.hrvValue ?? "—"}
          foot={hrv?.feedback ?? "—"}
          icon="∿"
        />
      </div>
      <div className="mb-4 grid gap-4 min-[901px]:grid-cols-2">
        <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
          <h2 className="text-lg font-[680]">Sleep stage estimates</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Last night · times pending
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 min-[511px]:grid-cols-4">
            {sleepStages.map((stage) => (
              <div
                key={stage.label}
                className="text-[11px] text-[var(--muted)]"
              >
                {stage.label}
                <strong className="block text-xs text-[var(--ink)]">
                  {formatSleepDuration(stage.seconds)}
                </strong>
              </div>
            ))}
          </div>
          <p className="mt-3 border-t border-[#e9eee9] pt-2.5 text-[11px] text-[var(--muted)]">
            Consumer wearables estimate stages; they are not clinical sleep
            studies.
          </p>
        </article>
        <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
          <h2 className="text-lg font-[680]">Sleep consistency</h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Calculated after sleep history is connected.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3.5">
            <div>
              <div className="text-[27px] font-bold">—</div>
              <div className="text-[var(--muted)]">Average duration</div>
            </div>
            <div>
              <div className="text-[27px] font-bold">—</div>
              <div className="text-[var(--muted)]">Duration variability</div>
            </div>
          </div>
        </article>
      </div>
      <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
        <h2 className="text-lg font-[680]">
          Sleep duration & headache severity
        </h2>
        <MetricChart
          data={sleepPoints}
          name="Sleep duration"
          unit="h"
          height={250}
          loading={sleepLoading}
        />
      </article>
    </>
  );
}
