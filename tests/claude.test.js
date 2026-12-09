'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('path');
const { extractQuota, buildInput, candidatePaths } = require('../src/claude');

test('candidatePaths : ordre PATH, .local\\bin, npm (.cmd en shell)', () => {
  const list = candidatePaths({ USERPROFILE: 'C:\\Users\\a', APPDATA: 'C:\\Users\\a\\AppData\\Roaming' }, 'win32');
  assert.deepEqual(list.map((c) => c.command), [
    'claude',
    path.join('C:\\Users\\a', '.local', 'bin', 'claude.exe'),
    path.join('C:\\Users\\a\\AppData\\Roaming', 'npm', 'claude.cmd'),
  ]);
  assert.deepEqual(list.map((c) => c.shell), [false, false, true]);
  assert.equal(list[0].file, null);
});

test('candidatePaths : variables absentes ou autre OS', () => {
  assert.deepEqual(candidatePaths({}, 'win32').map((c) => c.command), ['claude']);
  assert.deepEqual(candidatePaths({ USERPROFILE: 'x', APPDATA: 'y' }, 'linux').map((c) => c.command), ['claude']);
});

const ev = (info) => JSON.stringify({ type: 'rate_limit_event', rate_limit_info: info });

test('extractQuota : ratio 0-1 et resetsAt en secondes', () => {
  const out = ev({ rateLimitType: 'five_hour', utilization: 0.42, resetsAt: 1800000000 });
  assert.deepEqual(extractQuota(out), { ratio: 0.42, resetAt: 1800000000000 });
});

test('extractQuota : format réel du CLI (unifiedWindows.five_hour)', () => {
  const out = ev({ status: 'allowed', resetsAt: 1796816400, rateLimitType: 'five_hour',
    unifiedWindows: { five_hour: { utilization: 0.04, resetsAt: 1796816400 }, seven_day: { utilization: 0.21, resetsAt: 1797001200 } } });
  assert.deepEqual(extractQuota(out), { ratio: 0.04, resetAt: 1796816400000 });
});

test('extractQuota : pourcent divisé par 100', () => {
  const out = ev({ rateLimitType: 'five_hour', utilization: 73, resetsAt: 1800000000 });
  assert.deepEqual(extractQuota(out), { ratio: 0.73, resetAt: 1800000000000 });
});

test('extractQuota : resetsAt déjà en ms conservé', () => {
  const out = ev({ rateLimitType: 'five_hour', utilization: 0.5, resetsAt: 1800000000000 });
  assert.equal(extractQuota(out).resetAt, 1800000000000);
});

test('extractQuota : autre rateLimitType ignoré', () => {
  const out = ev({ rateLimitType: 'seven_day', utilization: 0.9, resetsAt: 1800000000 });
  assert.equal(extractQuota(out), null);
});

test('extractQuota : garde le dernier événement five_hour', () => {
  const out = [
    ev({ rateLimitType: 'five_hour', utilization: 0.1, resetsAt: 1800000000 }),
    'ligne non JSON',
    ev({ rateLimitType: 'seven_day', utilization: 0.9, resetsAt: 1800000000 }),
    ev({ rateLimitType: 'five_hour', utilization: 0.6, resetsAt: 1800000000 }),
    '{"type":"result","result":"x"}',
  ].join('\n');
  assert.equal(extractQuota(out).ratio, 0.6);
});

test('extractQuota : aucun événement → null', () => {
  assert.equal(extractQuota('{"type":"system"}'), null);
  assert.equal(extractQuota(''), null);
});

test('buildInput : sans context, image puis prompt', () => {
  const o = JSON.parse(buildInput('QUJD', 'P'));
  assert.deepEqual(o.message.content.map((c) => c.type), ['image', 'text']);
  assert.deepEqual(JSON.parse(buildInput('QUJD', 'P', '')), o);
});

test('buildInput : context placé avant l\'image', () => {
  const o = JSON.parse(buildInput('QUJD', 'P', 'CTX'));
  assert.deepEqual(o.message.content.map((c) => c.type), ['text', 'image', 'text']);
  assert.equal(o.message.content[0].text, 'CTX');
  assert.equal(o.message.content[2].text, 'P');
});
