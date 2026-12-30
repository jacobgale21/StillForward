import { useEffect, useState } from "react";
import {
  daysAgoLocal,
  getSummary,
  todayLocal,
  type DailySummary,
  type SleepSummary,
  type HRVSummary,
} from "../api.ts";

export function useTodaySummary() {
  const [summary, setSummary] = useState<DailySummary | null>(null);
  const [sleep, setSleep] = useState<SleepSummary | null>(null);
  const [hrv, setHrv] = useState<HRVSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getSummary(todayLocal(), todayLocal())
      .then((summary) => {
        if (!cancelled) {
          setSummary(summary.summary[0]);
          setSleep(summary.sleep[0]);
          setHrv(summary.hrv[0]);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Could not load today's summary.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return {
    summary,
    sleep,
    hrv,
    error,
    loading,
  };
}

export function useSummaryRange(rangeDays: number) {
  const [summary, setSummary] = useState<DailySummary[]>([]);
  const [sleep, setSleep] = useState<SleepSummary[]>([]);
  const [hrv, setHrv] = useState<HRVSummary[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const cappedRange = Math.min(rangeDays, 28);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getSummary(daysAgoLocal(cappedRange - 1), todayLocal())
      .then((summary) => {
        if (!cancelled) {
          setSummary(summary.summary);
          setSleep(summary.sleep);
          setHrv(summary.hrv);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Could not load step history.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [cappedRange]);

  return { summary, sleep, hrv, error, loading };
}
