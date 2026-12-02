export const GAME_PRIMARY_ORIGIN = 'https://game.ra2web.com';
export const GAME_FALLBACK_ORIGIN = 'https://gonghui.k0s.cn';

const PROBE_TIMEOUT_MS = 5000;

export type GameTarget = {
  pathname: string;
  query: string;
  hash: string;
};

export type GameEntryUrls = {
  primary: string;
  fallback: string;
};

/**
 * Copy path, query, and hash onto the primary and fallback origins.
 * The host of `legacyUrl` is ignored so this cannot become an open redirect.
 */
export function gameEntryUrls(legacyUrl: string): GameEntryUrls {
  const url = new URL(legacyUrl);
  const target: GameTarget = {
    pathname: url.pathname || '/',
    query: url.search.startsWith('?') ? url.search.slice(1) : '',
    hash: url.hash.startsWith('#') ? url.hash.slice(1) : '',
  };
  return {
    primary: gameDestination(GAME_PRIMARY_ORIGIN, target),
    fallback: gameDestination(GAME_FALLBACK_ORIGIN, target),
  };
}

/** Root entry used by every current play link. */
export const GAME_ENTRY_URL = gameEntryUrls(`${GAME_FALLBACK_ORIGIN}/`).primary;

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

/**
 * Browser availability check. `no-cors` makes a real GET without reading the
 * response, so a missing CORS header does not count as the host being down.
 * Only a thrown fetch (DNS, connection, TLS, timeout) selects the fallback.
 */
export async function chooseGameEntryUrl(pageUrl: string, fetchImpl: typeof fetch = fetch): Promise<string> {
  const { primary, fallback } = gameEntryUrls(pageUrl);
  const probe = new URL(primary);
  probe.hash = '';

  try {
    await fetchImpl(probe.href, {
      method: 'GET',
      mode: 'no-cors',
      cache: 'no-store',
      signal: AbortSignal.timeout(PROBE_TIMEOUT_MS),
    });
    return primary;
  } catch {
    return fallback;
  }
}
