import { useEffect, useState } from "react";
import {
  daysAgoLocal,
  getSummary,
  todayLocal,
  type SleepSummary,
} from "../api.ts";

export function useTodaySleep() {
  const [sleep, setSleep] = useState<SleepSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getSummary(todayLocal(), todayLocal())
      .then((summary) => {
        if (!cancelled) {
          setSleep(summary.sleep[0]);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Could not load today's .");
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
    sleep,
    sleepToday: sleep?.sleepSeconds ?? null,
    error,
    loading,
  };
}

export function useSleepRange(rangeDays: number) {
  const [sleep, setSleep] = useState<SleepSummary[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const cappedRange = Math.min(rangeDays, 28);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getSummary(daysAgoLocal(cappedRange - 1), todayLocal())
      .then((summary) => {
        if (!cancelled) {
          setSleep(summary.sleep);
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

  return { sleep, error, loading };
}
