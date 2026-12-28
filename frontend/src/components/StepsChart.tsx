import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { WalkData } from "../api.ts";

interface StepsChartProps {
  steps: WalkData[];
  height?: number;
  loading?: boolean;
}

export default function StepsChart({
  steps,
  height = 220,
  loading = false,
}: StepsChartProps) {
  if (loading) {
    return (
      <div
        className="grid place-items-center rounded-xl border border-dashed border-[var(--line)] text-sm text-[var(--muted)]"
        style={{ height }}
      >
        Loading steps…
      </div>
    );
  }

  if (steps.length === 0) {
    return (
      <div
        className="grid place-items-center rounded-xl border border-dashed border-[var(--line)] text-sm text-[var(--muted)]"
        style={{ height }}
      >
        No step readings for this range yet.
      </div>
    );
  }

  return (
    <div style={{ height }} role="img" aria-label="Daily Garmin step counts">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={steps}>
          <CartesianGrid stroke="#e8ede8" vertical={false} />
          <XAxis dataKey="calendarDate" tick={{ fontSize: 11, fill: "#68776e" }} />
          <YAxis tick={{ fontSize: 11, fill: "#68776e" }} />
          <Tooltip />
          <Bar dataKey="totalSteps" fill="#60967b" name="Steps" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
