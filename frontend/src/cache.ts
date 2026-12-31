// Cache for 30 minutes
const TTL_MS = 30 * 60 * 1000;

interface CacheEntry<T> {
  savedAt: number;
  data: T;
}

const memory = new Map<string, CacheEntry<unknown>>();

function readStorage<T>(key: string): CacheEntry<T> | null {
  const raw = localStorage.getItem(key);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as CacheEntry<T>;
  } catch {
    return null;
  }
}

export async function cached<T>(
  key: string,
  fetcher: () => Promise<T>,
  ttlMs = TTL_MS,
): Promise<T> {
  const now = Date.now();
  const cachedEntry =
    (memory.get(key) as CacheEntry<T> | undefined) ?? readStorage<T>(key);

  if (cachedEntry && now - cachedEntry.savedAt < ttlMs) {
    memory.set(key, cachedEntry);
    return cachedEntry.data;
  }

  const data = await fetcher();
  const entry = { savedAt: now, data };
  memory.set(key, entry);
  localStorage.setItem(key, JSON.stringify(entry));
  return data;
}

export function clearCache(): void {
  memory.clear();
  const keys = Object.keys(localStorage);
  for (const key of keys) {
    if (key.startsWith("summary:")) {
      localStorage.removeItem(key);
    }
  }
}
