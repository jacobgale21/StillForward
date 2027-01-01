const TTL_MS = 30 * 60 * 1000;

interface CacheEntry<T> {
  savedAt: number;
  data: T;
}

const memory = new Map<string, CacheEntry<unknown>>();
const inflight = new Map<string, Promise<unknown>>();

function readStorage<T>(key: string): CacheEntry<T> | null {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as CacheEntry<T>;
  } catch {
    return null;
  }
}

function readFresh<T>(key: string, ttlMs: number): T | null {
  const now = Date.now();
  const cachedEntry =
    (memory.get(key) as CacheEntry<T> | undefined) ?? readStorage<T>(key);

  if (cachedEntry && now - cachedEntry.savedAt < ttlMs) {
    memory.set(key, cachedEntry);
    return cachedEntry.data;
  }

  return null;
}

export async function cached<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs = TTL_MS,
): Promise<T> {
  const fresh = readFresh<T>(key, ttlMs);
  if (fresh !== null) {
    return fresh;
  }

  const pending = inflight.get(key) as Promise<T> | undefined;
  if (pending) {
    return pending;
  }

  const request = fetcher()
    .then((data) => {
      const entry = { savedAt: Date.now(), data };
      memory.set(key, entry);
      localStorage.setItem(key, JSON.stringify(entry));
      return data;
    })
    .finally(() => {
      inflight.delete(key);
    });

  inflight.set(key, request);
  return request;
}

export function clearCache(): void {
  memory.clear();
  inflight.clear();
  const keys = Object.keys(localStorage);
  for (const key of keys) {
    if (key.startsWith("summary:")) {
      localStorage.removeItem(key);
    }
  }
}
