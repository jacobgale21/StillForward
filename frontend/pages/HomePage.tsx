// frontend/pages/HomePage.tsx
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { getWalkData, type WalkData } from "../src/api.ts";

export default function HomePage() {
  const [steps, setSteps] = useState<WalkData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getWalkData()
      .then(setSteps)
      .catch(() => setError("Could not load today's steps."));
  }, []);

  const todaySteps = steps[0]?.totalSteps ?? 0;

  return (
    <div>
      <h1>Home</h1>
      <p>Today: {todaySteps.toLocaleString()} steps</p>
      {error ? <p>{error}</p> : null}
      <div style={{ width: "100%", height: 320 }}>
        <ResponsiveContainer>
          <BarChart data={steps}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="calendarDate" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="totalSteps" fill="#aa3bff" name="Steps" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
