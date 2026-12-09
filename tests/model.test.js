'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { pickModel, AUTO_THRESHOLD } = require('../src/model');

const NOW = 1_800_000_000_000;
const future = NOW + 3600_000;

test('AUTO_THRESHOLD = 0.7', () => {
  assert.equal(AUTO_THRESHOLD, 0.7);
});

test('pickModel : réglage manuel renvoyé tel quel', () => {
  assert.equal(pickModel('haiku', { ratio: 0.99, resetAt: future }, NOW), 'haiku');
  assert.equal(pickModel('opus', { ratio: 0.99, resetAt: future }, NOW), 'opus');
  assert.equal(pickModel('sonnet', null, NOW), 'sonnet');
});

test('pickModel : auto sans quota = opus', () => {
  assert.equal(pickModel('auto', null, NOW), 'opus');
  assert.equal(pickModel('auto', undefined, NOW), 'opus');
});

test('pickModel : auto à 0.69 = opus, à 0.7 = sonnet', () => {
  assert.equal(pickModel('auto', { ratio: 0.69, resetAt: future }, NOW), 'opus');
  assert.equal(pickModel('auto', { ratio: 0.7, resetAt: future }, NOW), 'sonnet');
  assert.equal(pickModel('auto', { ratio: 0.95, resetAt: future }, NOW), 'sonnet');
});

test('pickModel : fenêtre expirée = opus', () => {
  assert.equal(pickModel('auto', { ratio: 0.95, resetAt: NOW - 1 }, NOW), 'opus');
  assert.equal(pickModel('auto', { ratio: 0.95, resetAt: NOW }, NOW), 'opus');
});
