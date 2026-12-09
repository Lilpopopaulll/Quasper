'use strict';
// Fonctions pures : lecture de la réponse de Claude et calcul de la mini-fenêtre.

const PROMPT = [
  'Look at this screenshot. Identify the multiple-choice question (MCQ) visible on screen and solve it.',
  'Ignore any tiny answer window that may be shown in the bottom-right corner of the screen.',
  'If several MCQs are visible, solve every one of them, in reading order from top to bottom',
  '(then left to right when side by side), and reply with one line "ANSWER: <options>" per question, in that same order.',
  'Use the exact identifiers as displayed (letters or numbers),',
  'separated by commas when several answers are correct',
  '(e.g. "ANSWER: B" or "ANSWER: A, C").',
  'If no MCQ is visible, reply exactly "ANSWER: NONE".',
  'No explanation, no other text.',
].join(' ');

// Analyse le contenu d'une ligne ANSWER ; null si NONE ou invalide.
function parseLine(raw) {
  raw = raw.trim();
  if (/^[\s*_`.()]*none[\s*_`.()]*$/i.test(raw)) return null;

  const parts = raw.split(/\s*(?:,|;|&|\/|\band\b|\bet\b)\s*/i);
  const options = [];
  for (const part of parts) {
    const token = part.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    if (!token) continue;
    if (token.length > 3) return null;
    if (!options.includes(token)) options.push(token);
  }
  if (options.length === 0) return null;
  return { options, display: options.join(', ') };
}

// Toutes les lignes "ANSWER: ..." du texte, dans l'ordre (insensible à la casse).
function parseAnswer(text) {
  if (typeof text !== 'string') return { found: false };
  const answers = [];
  for (const line of text.split(/\r?\n/)) {
    const m = /^[\s*_`>#-]*ANSWER\s*:\s*(.*?)\s*[*_`]*\s*$/i.exec(line);
    if (!m) continue;
    const a = parseLine(m[1]);
    if (a) answers.push(a);
  }
  if (answers.length === 0) return { found: false };
  return {
    found: true,
    answers,
    options: answers[0].options,
    display: answers.map((a) => a.display).join('\n'),
  };
}

// Largeur de la mini-fenêtre selon la ligne la plus longue : 18 + 9 px par caractère, min 30.
function overlayWidth(text) {
  const longest = String(text).split('\n')
    .reduce((n, l) => Math.max(n, Array.from(l).length), 0);
  return Math.max(20, 10 + 6 * longest);
}

// Hauteur de la mini-fenêtre : padding + lignes * hauteur de ligne, min 16.
function overlayHeight(text, lineHeight = 12, padding = 4) {
  const lines = String(text).split('\n').length;
  return Math.max(16, padding + lines * lineHeight);
}

// Coin bas droit de la zone de travail, avec marge.
function overlayBounds(workArea, width, height, margin) {
  const m = margin === undefined ? 8 : margin;
  return {
    x: workArea.x + workArea.width - width - m,
    y: workArea.y + workArea.height - height - m,
    width,
    height,
  };
}

module.exports = { PROMPT, parseAnswer, overlayWidth, overlayHeight, overlayBounds };
