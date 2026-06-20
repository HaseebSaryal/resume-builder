const cache = new Map();
const TTL_MS = 60 * 60 * 1000;

function hashKey(input) {
  let hash = 0;
  const str = typeof input === 'string' ? input : JSON.stringify(input);
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return String(hash);
}

export function getCached(key) {
  const entry = cache.get(hashKey(key));
  if (!entry) return null;
  if (Date.now() > entry.expiresAt) {
    cache.delete(hashKey(key));
    return null;
  }
  return entry.value;
}

export function setCache(key, value, ttlMs = TTL_MS) {
  cache.set(hashKey(key), { value, expiresAt: Date.now() + ttlMs });
}
