import { useEffect, useState } from "react";
import {
  daysAgoLocal,
  getSteps,
  todayLocal,
  type WalkData,
} from "../api.ts";

export function useTodaySteps() {
  const [steps, setSteps] = useState<WalkData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    getSteps(todayLocal(), todayLocal())
      .then((data) => {
        if (!cancelled) {
          setSteps(data);
          setError(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Could not load today's steps.");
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
    steps,
    todaySteps: steps[0]?.totalSteps ?? null,
    error,
    loading,
  };
}

export function useStepRange(rangeDays: number) {
  const [steps, setSteps] = useState<WalkData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const cappedRange = Math.min(rangeDays, 28);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getSteps(daysAgoLocal(cappedRange - 1), todayLocal())
      .then((data) => {
        if (!cancelled) {
          setSteps(data);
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

  return { steps, error, loading };
}
