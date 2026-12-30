import { useEffect, useState } from "react";
import {
  daysAgoLocal,
  getSummary,
  todayLocal,
  type DailySummary,
} from "../api.ts";

export function useTodaySummary() {
  const [summary, setSummary] = useState<DailySummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getSummary(todayLocal(), todayLocal())
      .then((summary) => {
        if (!cancelled) {
          setSummary(summary.summary[0]);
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
    error,
    loading,
  };
}

export function useSummaryRange(rangeDays: number) {
  const [summary, setSummary] = useState<DailySummary[]>([]);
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

  return { summary, error, loading };
}
