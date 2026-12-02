import assert from 'node:assert/strict';
import {
  GAME_ENTRY_HREF,
  GAME_FALLBACK_ORIGIN,
  GAME_PRIMARY_ORIGIN,
  gameDestination,
  gameEntryHref,
  resolveGameEntry,
  targetFromSearchParams,
} from './game-entry.ts';

const legacyUrls = ['https://gonghui.k0s.cn/', 'https://gonghui.k0s.cn', 'https://game.ra2web.com/'];

for (const legacyUrl of legacyUrls) {
  assert.equal(gameEntryHref(legacyUrl), '/play/');
}
assert.equal(GAME_ENTRY_HREF, '/play/');
assert.equal(
  gameEntryHref('https://evil.example/lobby/?x=1#top'),
  gameEntryHref('https://gonghui.k0s.cn/lobby/?x=1#top'),
);

const richLegacy = 'https://gonghui.k0s.cn/foo%20bar/?name=a%26b#a%20b';
const richHref = gameEntryHref(richLegacy);
const richTarget = targetFromSearchParams(new URL(richHref, 'https://www.ra2web.com').searchParams);
assert.equal(gameDestination(GAME_PRIMARY_ORIGIN, richTarget), 'https://game.ra2web.com/foo%20bar/?name=a%26b#a%20b');
assert.equal(gameDestination(GAME_FALLBACK_ORIGIN, richTarget), 'https://gonghui.k0s.cn/foo%20bar/?name=a%26b#a%20b');

const rootTarget = targetFromSearchParams(new URLSearchParams());
assert.equal(gameDestination(GAME_PRIMARY_ORIGIN, rootTarget), 'https://game.ra2web.com/');
assert.equal(gameDestination(GAME_FALLBACK_ORIGIN, rootTarget), 'https://gonghui.k0s.cn/');

for (const pathname of [
  'https://evil.example/phish',
  '//evil.example/phish',
  '/\\evil.example',
  '/%5Cevil.example',
  '/%2F%2Fevil.example',
  '/https://evil.example',
  '/%',
]) {
  const destination = gameDestination(GAME_PRIMARY_ORIGIN, { pathname, query: '', hash: '' });
  assert.equal(new URL(destination).origin, GAME_PRIMARY_ORIGIN, pathname);
  assert.equal(destination, 'https://game.ra2web.com/', pathname);
}

const fallbackDestination = gameDestination(GAME_FALLBACK_ORIGIN, {
  pathname: '//evil.example',
  query: 'a=1\r\nLocation: https://evil.example',
  hash: 'x\ny',
});
assert.equal(new URL(fallbackDestination).origin, GAME_FALLBACK_ORIGIN);

function fetchStatus(status: number, seen: { url?: string; init?: RequestInit }): typeof fetch {
  return (async (input, init) => {
    seen.url = String(input);
    seen.init = init;
    return new Response(null, { status });
  }) as typeof fetch;
}

const seen: { url?: string; init?: RequestInit } = {};
assert.equal(
  await resolveGameEntry(richTarget, fetchStatus(200, seen)),
  'https://game.ra2web.com/foo%20bar/?name=a%26b#a%20b',
);
assert.equal(seen.url, 'https://game.ra2web.com/foo%20bar/?name=a%26b');
assert.equal(seen.init?.method, 'GET');
assert.equal(seen.init?.redirect, 'manual');
assert.equal(seen.init?.cache, 'no-store');

assert.equal(await resolveGameEntry(rootTarget, fetchStatus(302, seen)), 'https://game.ra2web.com/');
assert.equal(await resolveGameEntry(rootTarget, fetchStatus(404, seen)), 'https://game.ra2web.com/');
assert.equal(await resolveGameEntry(rootTarget, fetchStatus(503, seen)), 'https://gonghui.k0s.cn/');

const failing = (async () => {
  throw new TypeError('fetch failed');
}) as typeof fetch;
assert.equal(
  await resolveGameEntry(richTarget, failing),
  'https://gonghui.k0s.cn/foo%20bar/?name=a%26b#a%20b',
);

console.log('Game entry checks passed');
