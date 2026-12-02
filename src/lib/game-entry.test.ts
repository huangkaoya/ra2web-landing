import assert from 'node:assert/strict';
import {
  GAME_ENTRY_URL,
  GAME_FALLBACK_ORIGIN,
  GAME_PRIMARY_ORIGIN,
  chooseGameEntryUrl,
  gameDestination,
  gameEntryUrls,
} from './game-entry.ts';

const legacyUrls = ['https://gonghui.k0s.cn/', 'https://gonghui.k0s.cn', 'https://game.ra2web.com/'];

for (const legacyUrl of legacyUrls) {
  const urls = gameEntryUrls(legacyUrl);
  assert.equal(urls.primary, 'https://game.ra2web.com/');
  assert.equal(urls.fallback, 'https://gonghui.k0s.cn/');
}
assert.equal(GAME_ENTRY_URL, 'https://game.ra2web.com/');
assert.equal(GAME_PRIMARY_ORIGIN, 'https://game.ra2web.com');
assert.equal(GAME_FALLBACK_ORIGIN, 'https://gonghui.k0s.cn');

const rich = gameEntryUrls('https://gonghui.k0s.cn/foo%20bar/?name=a%26b#a%20b');
assert.equal(rich.primary, 'https://game.ra2web.com/foo%20bar/?name=a%26b#a%20b');
assert.equal(rich.fallback, 'https://gonghui.k0s.cn/foo%20bar/?name=a%26b#a%20b');
assert.deepEqual(gameEntryUrls('https://evil.example/lobby/?x=1#top'), gameEntryUrls('https://gonghui.k0s.cn/lobby/?x=1#top'));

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
  assert.equal(destination, 'https://game.ra2web.com/', pathname);
}

const seen: { url?: string; init?: RequestInit } = {};
const okFetch = (async (input, init) => {
  seen.url = String(input);
  seen.init = init;
  return { status: 0, type: 'opaque', body: null } as Response;
}) as typeof fetch;

assert.equal(await chooseGameEntryUrl(rich.primary, okFetch), rich.primary);
assert.equal(seen.url, 'https://game.ra2web.com/foo%20bar/?name=a%26b');
assert.equal(seen.init?.method, 'GET');
assert.equal(seen.init?.mode, 'no-cors');
assert.equal(seen.init?.cache, 'no-store');

const failing = (async () => {
  throw new TypeError('Failed to fetch');
}) as typeof fetch;
assert.equal(await chooseGameEntryUrl(rich.primary, failing), rich.fallback);

console.log('Game entry checks passed');
