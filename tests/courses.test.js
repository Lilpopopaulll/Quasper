'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { loadCourses, buildContext } = require('../src/courses');

test('buildContext : vide', () => {
  assert.equal(buildContext(''), '');
  assert.equal(buildContext('   '), '');
  assert.equal(buildContext(undefined), '');
});

test('buildContext : non vide, fiches entre balises', () => {
  const s = buildContext('NOTES');
  assert.ok(s.includes('Reference course notes'));
  assert.ok(!s.includes('Paul'));
  assert.ok(s.includes('<course_notes>\nNOTES\n</course_notes>'));
});

test('loadCourses : dossier temporaire, ordre alphabétique', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'quasper-courses-'));
  try {
    fs.mkdirSync(path.join(dir, 'b-cours'));
    fs.mkdirSync(path.join(dir, 'a-cours'));
    fs.writeFileSync(path.join(dir, 'a-cours', 'ch2.md'), 'DEUX');
    fs.writeFileSync(path.join(dir, 'a-cours', 'ch1.md'), 'UN');
    fs.writeFileSync(path.join(dir, 'a-cours', 'note.txt'), 'IGNORE');
    fs.writeFileSync(path.join(dir, 'b-cours', 'ch3.md'), 'TROIS');
    fs.writeFileSync(path.join(dir, 'racine.md'), 'RACINE');
    const text = loadCourses(dir);
    assert.ok(text.indexOf('UN') < text.indexOf('DEUX'));
    assert.ok(text.indexOf('DEUX') < text.indexOf('TROIS'));
    assert.ok(!text.includes('IGNORE'));
    assert.ok(!text.includes('RACINE'));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('loadCourses : dossier vide ou absent → chaîne vide', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'quasper-courses-'));
  try {
    assert.equal(loadCourses(dir), '');
    assert.equal(loadCourses(path.join(dir, 'nope')), '');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
