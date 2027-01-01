// frontend/src/hooks/useSymptoms.ts
import { useEffect, useState } from "react";
import { getSymptoms, type Symptom } from "../api.ts";

export function useLatestSymptom() {
  const [latest, setLatest] = useState<Symptom | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    getSymptoms()
      .then((rows) => {
        if (!cancelled) {
          setLatest(rows[0] ?? null);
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

  return { latest, loading };
}
