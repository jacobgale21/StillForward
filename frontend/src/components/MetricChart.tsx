import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MetricPoint } from "../helper.ts";

interface MetricChartProps {
  data: MetricPoint[];
  name: string;
  unit?: string;
  height?: number;
  loading?: boolean;
  emptyMessage?: string;
}

export default function MetricChart({
  data,
  name,
  unit,
  height = 220,
  loading = false,
  emptyMessage = "No readings for this range yet.",
}: MetricChartProps) {
  if (loading) {
    return (
      <div
        className="grid place-items-center rounded-xl border border-dashed border-[var(--line)] text-sm text-[var(--muted)]"
        style={{ height }}
      >
        Loading {name.toLowerCase()}…
      </div>
    );
  }

  const points = data.filter((point) => point.value !== null);

  if (points.length === 0) {
    return (
      <div
        className="grid place-items-center rounded-xl border border-dashed border-[var(--line)] text-sm text-[var(--muted)]"
        style={{ height }}
      >
        {emptyMessage}
      </div>
    );
  }

  return (
    <div style={{ height }} role="img" aria-label={`Daily ${name}`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={points}>
          <CartesianGrid stroke="#e8ede8" vertical={false} />
          <XAxis
            dataKey="calendarDate"
            tick={{ fontSize: 11, fill: "#68776e" }}
          />
          <YAxis tick={{ fontSize: 11, fill: "#68776e" }} unit={unit} />
          <Tooltip />
          <Bar
            dataKey="value"
            fill="#60967b"
            name={name}
            radius={[6, 6, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
