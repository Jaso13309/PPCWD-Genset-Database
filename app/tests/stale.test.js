import { test } from 'node:test';
import assert from 'node:assert/strict';
import { computeStaleUnits } from '../src/utils/stale.js';

const dayStr = (offset) => {
  const d = new Date(Date.now() + offset * 86400000);
  return d.toISOString().slice(0, 10);
};
const ctx = (over = {}) => ({
  hoursLog: {}, pmSchedules: {}, manualPmLog: {}, inspectionReports: {},
  repairHistory: {}, fuelLog: {}, auditLog: [], ...over,
});
const ids = (rows) => rows.map(r => r.d.id);

test('no dated activity at all -> stale with days=null', () => {
  const rows = computeStaleUnits([{ id: 'GS-100' }], ctx());
  assert.deepEqual(ids(rows), ['GS-100']);
  assert.equal(rows[0].days, null);
});

test('old hours log only (>90d) -> stale', () => {
  const rows = computeStaleUnits([{ id: 'GS-101' }], ctx({
    hoursLog: { 'GS-101': [{ date: dayStr(-200), hours: 1000 }] },
  }));
  assert.deepEqual(ids(rows), ['GS-101']);
  assert.ok(rows[0].days > 90);
});

test('recent hours log clears stale', () => {
  const rows = computeStaleUnits([{ id: 'GS-102' }], ctx({
    hoursLog: { 'GS-102': [{ date: dayStr(-10), hours: 1000 }] },
  }));
  assert.deepEqual(ids(rows), []);
});

test('recent PM schedule date clears stale (GS-037 path)', () => {
  const rows = computeStaleUnits([{ id: 'GS-037' }], ctx({
    hoursLog: { 'GS-037': [{ date: dayStr(-140), hours: 7245 }] },
    pmSchedules: { 'GS-037': { lastPMDate: dayStr(-5), lastPMHours: 7245 } },
  }));
  assert.deepEqual(ids(rows), []);
});

test('recent audit EDIT UNIT clears stale (GS-045 path)', () => {
  const rows = computeStaleUnits([{ id: 'GS-045' }], ctx({
    auditLog: [{ action: 'EDIT UNIT', detail: 'GS-045', at: new Date(Date.now() - 2 * 86400000).toISOString() }],
  }));
  assert.deepEqual(ids(rows), []);
});

test('old audit entry does not clear stale', () => {
  const rows = computeStaleUnits([{ id: 'GS-103' }], ctx({
    auditLog: [{ action: 'EDIT UNIT', detail: 'GS-103', at: new Date(Date.now() - 200 * 86400000).toISOString() }],
  }));
  assert.deepEqual(ids(rows), ['GS-103']);
});

test('recent manual PM service date clears stale; old does not', () => {
  const recent = computeStaleUnits([{ id: 'GS-104' }], ctx({
    manualPmLog: { 'GS-104': [{ date: dayStr(-20) }] },
  }));
  assert.deepEqual(ids(recent), []);
  const old = computeStaleUnits([{ id: 'GS-104' }], ctx({
    manualPmLog: { 'GS-104': [{ date: dayStr(-400), createdAt: new Date().toISOString() }] },
  }));
  assert.deepEqual(ids(old), ['GS-104']);
});

test('inspection savedAt recent (single-object shape) clears stale', () => {
  const rows = computeStaleUnits([{ id: 'GS-105' }], ctx({
    inspectionReports: { 'GS-105': { id: 'IR-1', gensetId: 'GS-105', date: 'March 30, 2026', savedAt: new Date(Date.now() - 86400000).toISOString() } },
  }));
  assert.deepEqual(ids(rows), []);
});

test('recent fuel entry clears stale; old repair does not', () => {
  const fuel = computeStaleUnits([{ id: 'GS-106' }], ctx({
    fuelLog: { 'GS-106': [{ date: dayStr(-3), litres: 50 }] },
  }));
  assert.deepEqual(ids(fuel), []);
  const rep = computeStaleUnits([{ id: 'GS-107' }], ctx({
    repairHistory: { 'GS-107': [{ date: dayStr(-300), dateCompleted: '' }] },
  }));
  assert.deepEqual(ids(rep), ['GS-107']);
});
