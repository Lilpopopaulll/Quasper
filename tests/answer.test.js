'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseAnswer, overlayBounds, overlayWidth, overlayHeight, PROMPT } = require('../src/answer');
const { buildArgs, buildInput, extractResult } = require('../src/claude');

test('parseAnswer : lettre seule', () => {
  assert.deepEqual(parseAnswer('ANSWER: B'), {
    found: true,
    answers: [{ options: ['B'], display: 'B' }],
    options: ['B'],
    display: 'B',
  });
});

test('parseAnswer : plusieurs lettres', () => {
  const r = parseAnswer('ANSWER: A, C');
  assert.deepEqual(r.options, ['A', 'C']);
  assert.equal(r.display, 'A, C');
});

test('parseAnswer : numéros', () => {
  assert.deepEqual(parseAnswer('ANSWER: 2').options, ['2']);
  assert.deepEqual(parseAnswer('ANSWER: 2.').options, ['2']);
  assert.deepEqual(parseAnswer('ANSWER: 1, 3').options, ['1', '3']);
});

test('parseAnswer : ponctuation et minuscules', () => {
  assert.deepEqual(parseAnswer('ANSWER: b)').options, ['B']);
  assert.deepEqual(parseAnswer('answer: (c)').options, ['C']);
  assert.deepEqual(parseAnswer('Answer: a), d)').options, ['A', 'D']);
});

test('parseAnswer : NONE', () => {
  assert.deepEqual(parseAnswer('ANSWER: NONE'), { found: false });
  assert.deepEqual(parseAnswer('answer: none'), { found: false });
});

test('parseAnswer : sans ligne ANSWER', () => {
  assert.deepEqual(parseAnswer('La réponse est B'), { found: false });
  assert.deepEqual(parseAnswer(''), { found: false });
  assert.deepEqual(parseAnswer(undefined), { found: false });
});

test('parseAnswer : doublons supprimés, ordre gardé', () => {
  assert.deepEqual(parseAnswer('ANSWER: C, A, c').options, ['C', 'A']);
});

test('parseAnswer : 2 lignes, ordre gardé', () => {
  const r = parseAnswer('ANSWER: A\nréflexion...\nANSWER: D');
  assert.deepEqual(r.answers.map((a) => a.options), [['A'], ['D']]);
  assert.deepEqual(r.options, ['A']);
  assert.equal(r.display, 'A\nD');
});

test('parseAnswer : 3 lignes dans l\'ordre', () => {
  const r = parseAnswer('ANSWER: B\nANSWER: A, C\nANSWER: 2');
  assert.equal(r.found, true);
  assert.equal(r.answers.length, 3);
  assert.deepEqual(r.answers[1].options, ['A', 'C']);
  assert.equal(r.display, 'B\nA, C\n2');
});

test('parseAnswer : NONE au milieu ou invalide ignoré', () => {
  assert.equal(parseAnswer('ANSWER: A\nANSWER: NONE\nANSWER: C').display, 'A\nC');
  assert.equal(parseAnswer('ANSWER: A\nANSWER: Paris').display, 'A');
  assert.deepEqual(parseAnswer('ANSWER: NONE\nANSWER: NONE'), { found: false });
});

test('parseAnswer : jeton trop long refusé', () => {
  assert.deepEqual(parseAnswer('ANSWER: Paris'), { found: false });
});

test('parseAnswer : texte autour de la ligne', () => {
  assert.deepEqual(parseAnswer('Voici :\nANSWER: B\n').options, ['B']);
});

test('overlayBounds : coin bas droit avec marge', () => {
  const b = overlayBounds({ x: 0, y: 0, width: 1920, height: 1040 }, 40, 26, 8);
  assert.deepEqual(b, { x: 1872, y: 1006, width: 40, height: 26 });
});

test('overlayBounds : workArea décalée', () => {
  const b = overlayBounds({ x: 100, y: 50, width: 800, height: 600 }, 30, 26, 8);
  assert.deepEqual(b, { x: 862, y: 616, width: 30, height: 26 });
});

test('overlayWidth : 10 + 6/car, min 20', () => {
  assert.equal(overlayWidth('B'), 20);
  assert.equal(overlayWidth('A, C'), 34);
  assert.equal(overlayWidth('…'), 20);
});

test('overlayWidth : multi-ligne, ligne la plus longue', () => {
  assert.equal(overlayWidth('B\nA, C\n2'), 34);
  assert.equal(overlayWidth('B\nC'), 20);
});

test('overlayHeight : 1 ligne = 16, puis 4 + 12/ligne', () => {
  assert.equal(overlayHeight('B'), 16);
  assert.equal(overlayHeight('B\nC'), 28);
  assert.equal(overlayHeight('B\nC\nD'), 40);
});

test('buildArgs', () => {
  assert.deepEqual(buildArgs('sonnet'), [
    '-p', '--input-format', 'stream-json', '--output-format', 'stream-json',
    '--verbose', '--model', 'sonnet', '--max-turns', '1',
  ]);
});

test('buildInput : une ligne JSON image + texte', () => {
  const s = buildInput('QUJD', PROMPT);
  assert.ok(s.endsWith('\n'));
  assert.equal(s.trim().split('\n').length, 1);
  const o = JSON.parse(s);
  assert.equal(o.type, 'user');
  assert.equal(o.message.role, 'user');
  assert.equal(o.message.content[0].type, 'image');
  assert.equal(o.message.content[0].source.media_type, 'image/png');
  assert.equal(o.message.content[0].source.data, 'QUJD');
  assert.equal(o.message.content[1].text, PROMPT);
});

test('extractResult : garde le dernier événement result', () => {
  const out = [
    '{"type":"system","subtype":"init"}',
    '{"type":"assistant","message":{}}',
    'ligne non JSON',
    '{"type":"result","is_error":false,"result":"ANSWER: B"}',
    '',
  ].join('\n');
  assert.deepEqual(extractResult(out), { text: 'ANSWER: B', isError: false });
});

test('extractResult : erreur et absence de résultat', () => {
  assert.deepEqual(
    extractResult('{"type":"result","is_error":true,"result":"boom"}'),
    { text: 'boom', isError: true },
  );
  assert.equal(extractResult('{"type":"system"}'), null);
  assert.equal(extractResult(''), null);
});
