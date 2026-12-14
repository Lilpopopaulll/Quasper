'use strict';
// Fiches de cours : cours/<matière>/*.md, injectées comme contexte avant l'image. Aucun require('electron').

const fs = require('fs');
const path = require('path');

// Lit tous les .md des sous-dossiers de `dir` (ordre alphabétique). '' si rien ou erreur.
function loadCourses(dir) {
  try {
    const parts = [];
    const subs = fs.readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();
    for (const sub of subs) {
      const files = fs.readdirSync(path.join(dir, sub))
        .filter((f) => f.toLowerCase().endsWith('.md'))
        .sort();
      for (const f of files) {
        const text = fs.readFileSync(path.join(dir, sub, f), 'utf8').trim();
        if (text) parts.push(`--- ${sub}/${f} ---\n${text}`);
      }
    }
    return parts.join('\n\n');
  } catch {
    return '';
  }
}

function buildContext(coursesText) {
  if (typeof coursesText !== 'string' || !coursesText.trim()) return '';
  return [
    'Reference course notes (Computer Network: transport, network, link and physical layers; '
    + 'BDAPP: foundation models, multimodal AI, RAG, LLM applications, MCP, MTL, MoE). '
    + 'If a question on screen relates to one of these courses, base your answer on these notes: '
    + 'they reflect the course\'s expected answers and terminology. Otherwise ignore them.',
    '<course_notes>',
    coursesText,
    '</course_notes>',
  ].join('\n');
}

module.exports = { loadCourses, buildContext };
