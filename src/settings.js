'use strict';
// Réglages persistés dans un petit fichier JSON.

const fs = require('fs');

const VERSION = 3;
// Demande de Paul (09/12) : toujours sonnet, plus d'opus ni de bascule auto.
const MODELS = ['sonnet'];
const DEFAULTS = { model: 'sonnet', quota: null };

function validQuota(q) {
  return q && typeof q === 'object'
    && typeof q.ratio === 'number' && Number.isFinite(q.ratio)
    && typeof q.resetAt === 'number' && Number.isFinite(q.resetAt);
}

function load(file) {
  try {
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    // Fichier d'avant la v3 (auto / opus) : on repart sur sonnet.
    const model = data.version === VERSION && MODELS.includes(data.model) ? data.model : DEFAULTS.model;
    const quota = validQuota(data.quota) ? { ratio: data.quota.ratio, resetAt: data.quota.resetAt } : null;
    return { ...DEFAULTS, model, quota };
  } catch {
    return { ...DEFAULTS };
  }
}

function save(file, settings) {
  try {
    fs.writeFileSync(file, JSON.stringify({ ...settings, version: VERSION }, null, 2), 'utf8');
  } catch { /* non bloquant */ }
}

module.exports = { VERSION, MODELS, DEFAULTS, load, save };
