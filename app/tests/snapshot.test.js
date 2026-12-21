import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shouldSnapshot, buildSnapshot, parseSnapshot, SNAPSHOT_INTERVAL_MS } from '../src/utils/snapshot.js';

const memStore = (init = {}) => {
  const m = new Map(Object.entries(init));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
};

test('shouldSnapshot: first run and after interval', () => {
  const now = 10 * SNAPSHOT_INTERVAL_MS;
  assert.equal(shouldSnapshot(0, now), true);
  assert.equal(shouldSnapshot(null, now), true);
  assert.equal(shouldSnapshot(now - SNAPSHOT_INTERVAL_MS, now), true);
  assert.equal(shouldSnapshot(now - 1000, now), false);
});

test('buildSnapshot captures only known keys present in store', () => {
  const store = memStore({ ppcwd_data: '[]', ppcwd_hours: '{}', unrelated_key: 'x' });
  const snap = buildSnapshot(store, 12345);
  assert.equal(snap.at, 12345);
  assert.deepEqual(Object.keys(snap.data).sort(), ['ppcwd_data', 'ppcwd_hours']);
});

test('parseSnapshot round-trips and rejects garbage', () => {
  const snap = buildSnapshot(memStore({ ppcwd_data: '[1]' }), 999);
  const parsed = parseSnapshot(JSON.stringify(snap));
  assert.equal(parsed.at, 999);
  assert.equal(parsed.data.ppcwd_data, '[1]');
  assert.equal(parseSnapshot('not json'), null);
  assert.equal(parseSnapshot('{"nope":1}'), null);
  assert.equal(parseSnapshot(null), null);
});
