import { Link } from "react-router";
import MetricCard from "../src/components/MetricCard.tsx";
import PageIntro from "../src/components/PageIntro.tsx";
import MetricChart from "../src/components/MetricChart.tsx";
import { useSummaryRange, useTodaySummary } from "../src/hooks/useSummary.ts";
import { useAppOutlet } from "../src/layout/outlet.ts";
import { useState } from "react";
import { formatSleepDuration } from "../src/helper.ts";
import { useLatestSymptom } from "../src/hooks/useSymptoms.ts";
export default function HomePage() {
  const { openLog } = useAppOutlet();
  const [range, setRange] = useState(7);
  const [metric, setMetric] = useState("steps");
  const history = useSummaryRange(range);
  const {
    summary,
    hrv,
    sleep,
    error: summaryError,
    loading: summaryLoading,
  } = useTodaySummary();

  const rangeSleep = history.sleep;
  const summaryHistory = history.summary;
  const hrvHistory = history.hrv;
  const { latest } = useLatestSymptom();
  const functioningLabel =
    latest?.daily_function === undefined
      ? "— / 10"
      : `${latest.daily_function} / 10`;
  const sleepStages = [
    { label: "Deep", seconds: sleep?.deepSleepSeconds ?? null },
    { label: "Light", seconds: sleep?.lightSleepSeconds ?? null },
    { label: "REM", seconds: sleep?.remSleepSeconds ?? null },
    { label: "Awake", seconds: sleep?.awakeCount ?? null },
  ];

  const stepPoints = summaryHistory?.map((day) => ({
    calendarDate: day.calendarDate,
    value: day.steps ?? null,
  }));

  const sleepPoints = rangeSleep?.map((day) => ({
    calendarDate: day.calendarDate,
    value: day.sleepSeconds === null ? null : day.sleepSeconds / 3600,
  }));

  const stressPoints = summaryHistory?.map((day) => ({
    calendarDate: day.calendarDate,
    value: day.avgStress,
  }));

  const hrvPoints = hrvHistory?.map((day) => ({
    calendarDate: day.calendarDate,
    value: day.hrvValue,
  }));

  const chart =
    metric === "sleep"
      ? { data: sleepPoints, name: "Sleep duration", unit: "h" }
      : metric === "stress"
        ? { data: stressPoints, name: "Average stress", unit: "" }
        : metric === "hrv"
          ? { data: hrvPoints, name: "HRV", unit: "" }
          : { data: stepPoints, name: "Steps", unit: "" };
  return (
    <>
      <PageIntro
        title="Your health, in perspective."
        subtitle="Bring your symptoms, sleep, and daily activity together."
        action={
          <button
            type="button"
            className="rounded-[10px] bg-[var(--deep)] px-4 py-2.5 text-[13px] font-[650] text-white"
            onClick={openLog}
          >
            + Log symptoms
          </button>
        }
      />

      <section className="hero-panel relative mb-5 flex flex-col items-start justify-between gap-4 overflow-hidden rounded-[18px] bg-[var(--deep)] px-7 py-6 text-white min-[511px]:flex-row min-[511px]:items-center">
        <div>
          <h2 className="text-2xl leading-tight font-[580]">
            Every day is part of your journey.
          </h2>
          <p className="mt-1.5 max-w-[610px] text-[13px] text-[#d9e9df]">
            Notice changes in how you feel and what you can do — not just the
            absence of pain.
          </p>
        </div>
        <Link
          to="/timeline"
          className="rounded-[10px] bg-[#f4f8f3] px-4 py-2.5 text-[13px] font-[650] text-[var(--deep)]"
        >
          Explore your timeline →
        </Link>
      </section>

      <div className="mb-5 grid grid-cols-2 gap-3.5 min-[901px]:grid-cols-5">
        <MetricCard
          label="Headache severity"
          value={
            <>
              —
              <small className="text-[15px] font-[550] tracking-normal text-[var(--muted)]">
                {" "}
                / 10
              </small>
            </>
          }
          foot={
            <span className="font-[650] text-[#745c75]">
              Placeholder until check-ins are saved
            </span>
          }
          icon="◉"
          tone="plum"
        />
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
          label="Average Stress"
          value={summary?.avgStress ?? "—"}
          foot="out of 100"
          icon="∿"
        />
        <MetricCard
          label="Steps today"
          value={
            summaryLoading
              ? "…"
              : summary?.steps === null
                ? "—"
                : (summary?.steps?.toLocaleString() ?? "—")
          }
          foot={summaryError ?? "Recorded activity, not a target"}
          icon="↗"
          tone="gold"
        />
        <MetricCard
          label="HRV"
          value={hrv?.hrvValue ?? "—"}
          foot={hrv?.feedback ?? "—"}
          icon="∿"
        />
      </div>

      <div className="mb-4 grid gap-4 min-[901px]:grid-cols-[minmax(0,1.8fr)_minmax(250px,1fr)]">
        <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
          <div className="mb-3.5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-[680]">
                How activity and symptoms line up
              </h2>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Daily steps are live. Headache severity stays blank until
                check-ins are stored.
              </p>
            </div>
            <Link
              to="/timeline"
              className="text-[13px] font-[650] text-[var(--green)]"
            >
              View timeline →
            </Link>
          </div>
          <div className="my-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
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
            <select
              className="h-8 rounded-lg border border-[var(--line)] bg-white px-2 text-xs"
              value={metric}
              onChange={(event) => setMetric(event.target.value)}
              aria-label="Compare metric"
            >
              <option value="sleep">Sleep duration</option>
              <option value="stress">Average stress</option>
              <option value="steps">Daily steps</option>
              <option value="hrv">HRV</option>
            </select>
          </div>

          <MetricChart
            data={chart.data}
            name={chart.name}
            unit={chart.unit}
            loading={history.loading}
          />
          {history.error ? (
            <p className="mt-2 text-xs text-[var(--muted)]">{history.error}</p>
          ) : null}
          <p className="mt-2.5 border-t border-[#e9eee9] pt-2.5 text-[11px] text-[var(--muted)]">
            Patterns are exploratory. An association does not establish that
            sleep or activity caused a symptom change.
          </p>
        </article>

        <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
          <div className="mb-3.5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-[680]">Recent check-ins</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Your symptoms, in your own words.
              </p>
            </div>
            <Link
              to="/journal"
              className="text-[13px] font-[650] text-[var(--green)]"
            >
              View all
            </Link>
          </div>
          {latest ? (
            <div className="rounded-[14px] border border-[#e9eee9] bg-[#fbfcfb] px-4 py-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <strong className="block text-lg font-[700] tracking-[-0.03em] text-[var(--ink)]">
                    {latest.symptom}
                  </strong>
                  <p className="mt-1.5 text-sm text-[var(--muted)]">
                    {latest.logged_on}
                  </p>
                </div>
                <span className="text-xl font-[750] tracking-[-0.04em] text-[var(--deep)]">
                  {latest.severity} / 10
                </span>
              </div>
              <p className="mt-3 text-[15px] leading-relaxed text-[var(--ink)]">
                {latest.note ?? "No note"}
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[var(--line)] px-4 py-8 text-center text-sm text-[var(--muted)]">
              No check-ins yet.
            </div>
          )}
          <button
            type="button"
            className="mt-3 w-full rounded-[10px] border border-[var(--line)] bg-white px-4 py-2.5 text-[13px] font-[650] text-[var(--deep)]"
            onClick={openLog}
          >
            ＋ Add a check-in
          </button>
          <div className="mt-3 rounded-[13px] border border-[#d9e7db] bg-[#eff5ef] px-3 py-3">
            <strong className="text-xs text-[var(--deep)]">
              Progress is more than a number.
            </strong>
            <p className="mt-1 text-[11px] leading-relaxed text-[#526e59]">
              Track how your day went alongside your pain level.
            </p>
          </div>
        </article>
      </div>

      <div className="grid gap-4 min-[901px]:grid-cols-2">
        <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
          <div className="mb-3.5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-[680]">Last night's sleep</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Wearable estimates pending
              </p>
            </div>
            <Link
              to="/sleep"
              className="text-[13px] font-[650] text-[var(--green)]"
            >
              Sleep details →
            </Link>
          </div>
          <div className="mt-4 flex h-[17px] gap-1 overflow-hidden rounded-[5px] bg-[#edf1ed]">
            <span className="w-1/4 bg-[#d7e3db]" />
            <span className="w-1/4 bg-[#d7e3db]" />
            <span className="w-1/4 bg-[#d7e3db]" />
            <span className="w-1/4 bg-[#d7e3db]" />
          </div>
          <div className="mt-2.5 grid grid-cols-2 gap-2 min-[511px]:grid-cols-4">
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
        </article>
        <article className="rounded-[18px] border border-[var(--line)] bg-white p-5 shadow-[var(--shadow)]">
          <div className="mb-3.5 flex items-start justify-between gap-4">
            <div>
              <h2 className="text-lg font-[680]">Daily functioning</h2>
              <p className="mt-1 text-xs text-[var(--muted)]">
                Self-reported quality of life, independent of pain.
              </p>
            </div>
            <Link
              to="/journal"
              className="text-[13px] font-[650] text-[var(--green)]"
            >
              See journal →
            </Link>
          </div>
          <div className="my-4 flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-[13px] bg-[var(--sage)] text-[22px] text-[var(--green)]">
              ↗
            </span>
            <div>
              <strong className="text-xl tracking-[-0.04em]">
                {functioningLabel}
              </strong>
              <p className="text-xs text-[var(--muted)]">
                Latest ability to participate in daily activities
              </p>
            </div>
          </div>
          <p className="border-t border-[#e9eee9] pt-2.5 text-[11px] text-[var(--muted)]">
            A difficult day is still part of the journey.
          </p>
        </article>
      </div>
    </>
  );
}
