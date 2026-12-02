export const GAME_PRIMARY_ORIGIN = 'https://game.ra2web.com';
export const GAME_FALLBACK_ORIGIN = 'https://gonghui.k0s.cn';

const ENTRY_PATH = '/play/';

export type GameTarget = {
  pathname: string;
  query: string;
  hash: string;
};

/**
 * Same-origin href for a game entry.
 * Only the path, query, and hash of `legacyUrl` are kept. The host is ignored
 * so callers cannot turn this into an open redirect.
 */
export function gameEntryHref(legacyUrl: string): string {
  const url = new URL(legacyUrl);
  const params = new URLSearchParams();
  if (url.pathname !== '/') params.set('path', url.pathname);
  if (url.search) params.set('query', url.search.slice(1));
  if (url.hash) params.set('hash', url.hash.slice(1));
  const qs = params.toString();
  return qs ? `${ENTRY_PATH}?${qs}` : ENTRY_PATH;
}

export function targetFromSearchParams(searchParams: Pick<URLSearchParams, 'get'>): GameTarget {
  return {
    pathname: searchParams.get('path') ?? '/',
    query: searchParams.get('query') ?? '',
    hash: searchParams.get('hash') ?? '',
  };
}

/**
 * Current user-facing game links are all the origin root: the gonghui URLs
 * have no extra path, query, or hash, and the existing game.ra2web.com link
 * is the same shape. They share one entry href.
 */
export const GAME_ENTRY_HREF = gameEntryHref(`${GAME_FALLBACK_ORIGIN}/`);

function sanitizePath(pathname: string): string {
  if (!pathname.startsWith('/') || pathname.startsWith('//') || /[\u0000\r\n\\]/.test(pathname)) {
    return '/';
  }
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return '/';
  }
  if (!decoded.startsWith('/') || decoded.startsWith('//') || /[\\\u0000]/.test(decoded) || decoded.includes('://')) {
    return '/';
  }
  return pathname;
}

function sanitizeQuery(query: string): string {
  const cleaned = query.replace(/[\u0000\r\n]/g, '').replace(/^\?/, '');
  return cleaned ? `?${cleaned}` : '';
}

function sanitizeHash(hash: string): string {
  const cleaned = hash.replace(/[\u0000\r\n]/g, '').replace(/^#/, '');
  return cleaned ? `#${cleaned}` : '';
}

export function gameDestination(origin: string, target: GameTarget): string {
  const base = new URL(origin);
  const composed = `${base.origin}${sanitizePath(target.pathname)}${sanitizeQuery(target.query)}${sanitizeHash(target.hash)}`;
  const parsed = new URL(composed);
  if (parsed.origin !== base.origin) return `${base.origin}/`;
  return parsed.href;
}

const PROBE_TIMEOUT_MS = 5000;

/**
 * Server-side availability check for the primary game URL.
 * A thrown fetch (DNS, TLS, connection, timeout) or an HTTP 5xx uses the fallback.
 * Any other status means the new host answered, including redirects and 4xx, so a
 * bot-block response does not hide a game the browser can still open.
 */
export async function resolveGameEntry(target: GameTarget, fetchImpl: typeof fetch = fetch): Promise<string> {
  const primary = gameDestination(GAME_PRIMARY_ORIGIN, target);
  const fallback = gameDestination(GAME_FALLBACK_ORIGIN, target);
  const probe = new URL(primary);
  probe.hash = '';

  try {
    const response = await fetchImpl(probe.href, {
      method: 'GET',
      redirect: 'manual',
      cache: 'no-store',
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
      headers: {
        Accept: 'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8',
        'User-Agent': 'Mozilla/5.0 (compatible; Ra2Web/1.0)',
      },
    });
    await response.body?.cancel().catch(() => undefined);
    if (response.status >= 500) return fallback;
    return primary;
  } catch {
    return fallback;
  }
}
