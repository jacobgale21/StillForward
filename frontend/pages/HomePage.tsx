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
import "./HomePage.css";

export default function HomePage() {
  const [steps, setSteps] = useState<WalkData[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    getWalkData()
      .then(setSteps)
      .catch(() => setError("Could not load today's steps."));
  }, []);

  const today = steps[0];
  const todaySteps = today?.totalSteps ?? 0;
  const stepGoal = today?.stepGoal;

  return (
    <main className="home">
      <section className="hero-panel">
        <p className="eyebrow">StillForward</p>
        <h1>See how daily patterns line up with neurological symptoms.</h1>
        <p className="lede">
          Track chronic migraine, NDPH, and related conditions alongside Garmin
          activity, sleep, and recovery data.
        </p>
      </section>

      <section className="stat-grid">
        <article className="stat-card">
          <p className="stat-label">Steps today</p>
          <p className="stat-value">{todaySteps.toLocaleString()}</p>
          {stepGoal ? (
            <p className="stat-meta">Goal: {stepGoal.toLocaleString()}</p>
          ) : null}
        </article>
        <article className="stat-card">
          <p className="stat-label">Symptom log</p>
          <p className="stat-value">Ready</p>
          <p className="stat-meta">
            Record headache, aura, sleep, and triggers
          </p>
        </article>
        <article className="stat-card">
          <p className="stat-label">Pattern view</p>
          <p className="stat-value">Coming soon</p>
          <p className="stat-meta">Compare symptoms with Garmin trends</p>
        </article>
      </section>

      {error ? <p className="error">{error}</p> : null}

      <section className="chart-card">
        <div className="chart-header">
          <h2>Today’s steps</h2>
          <p>A first Garmin signal to compare with symptom days.</p>
        </div>
        <div className="chart-frame">
          <ResponsiveContainer>
            <BarChart data={steps}>
              <CartesianGrid strokeDasharray="3 3" stroke="#d7e0dc" />
              <XAxis dataKey="calendarDate" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalSteps" fill="#3d6b63" name="Steps" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="focus-grid">
        <article>
          <h2>Chronic migraine</h2>
          <p>Log attack days and compare them with sleep, steps, and stress.</p>
        </article>
        <article>
          <h2>NDPH</h2>
          <p>
            Follow daily headache burden against recovery and activity trends.
          </p>
        </article>
        <article>
          <h2>Other neurological conditions</h2>
          <p>Keep one timeline for symptoms and wearable stats.</p>
        </article>
      </section>

      <p className="disclaimer">
        StillForward is a personal tracking tool. It does not diagnose or treat
        medical conditions.
      </p>
    </main>
  );
}
