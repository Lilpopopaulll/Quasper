'use strict';
// Choix du modèle : opus par défaut, sonnet si le quota 5 h est à 70 % ou plus. Pur.

const AUTO_THRESHOLD = 0.7;

function pickModel(setting, quota, now = Date.now()) {
  if (setting !== 'auto') return setting;
  if (quota && quota.resetAt > now && quota.ratio >= AUTO_THRESHOLD) return 'sonnet';
  return 'opus';
}

module.exports = { AUTO_THRESHOLD, pickModel };
