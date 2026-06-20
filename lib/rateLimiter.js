const store = new Map();

const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 20;

export function rateLimit(request, { max = MAX_REQUESTS, windowMs = WINDOW_MS } = {}) {
  const ip =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'anonymous';

  const now = Date.now();
  const entry = store.get(ip) || { count: 0, resetAt: now + windowMs };

  if (now > entry.resetAt) {
    entry.count = 0;
    entry.resetAt = now + windowMs;
  }

  entry.count += 1;
  store.set(ip, entry);

  if (entry.count > max) {
    const retryAfter = Math.ceil((entry.resetAt - now) / 1000);
    return { limited: true, retryAfter };
  }

  return { limited: false, remaining: max - entry.count };
}
