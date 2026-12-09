'use strict';
// Appel du CLI Claude Code (abonnement). Aucun require('electron') : testable avec node --test.

const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const TIMEOUT_MS = 120000;

function buildArgs(model) {
  return [
    '-p',
    '--input-format', 'stream-json',
    '--output-format', 'stream-json',
    '--verbose',
    '--model', model,
    '--max-turns', '1',
  ];
}

// Une ligne JSON (terminée par \n) pour stdin.
// Si `context` est non vide, un bloc texte est placé avant l'image.
function buildInput(pngBase64, prompt, context) {
  const content = [];
  if (typeof context === 'string' && context.trim()) content.push({ type: 'text', text: context });
  content.push({ type: 'image', source: { type: 'base64', media_type: 'image/png', data: pngBase64 } });
  content.push({ type: 'text', text: prompt });
  return JSON.stringify({ type: 'user', message: { role: 'user', content } }) + '\n';
}

// Dernier rate_limit_event de la fenêtre 5 h → { ratio (0-1), resetAt (ms) } ou null.
function extractQuota(stdoutText) {
  let found = null;
  for (const line of String(stdoutText).split(/\r?\n/)) {
    const l = line.trim();
    if (!l || l[0] !== '{') continue;
    let ev;
    try { ev = JSON.parse(l); } catch { continue; }
    if (!ev || ev.type !== 'rate_limit_event') continue;
    const info = ev.rate_limit_info;
    if (!info) continue;
    // Flux réel du CLI (09/12) : la fenêtre 5 h est dans unifiedWindows.five_hour, quel que soit rateLimitType.
    const win = info.unifiedWindows && info.unifiedWindows.five_hour;
    const src = win || (info.rateLimitType === 'five_hour' ? info : null);
    if (!src) continue;
    let ratio = Number(src.utilization);
    let resetAt = Number(src.resetsAt);
    if (!Number.isFinite(ratio) || !Number.isFinite(resetAt)) continue;
    if (ratio > 1) ratio /= 100;
    if (resetAt < 1e12) resetAt *= 1000;
    found = { ratio, resetAt };
  }
  return found;
}

// Dernier événement "result" du flux stdout → { text, isError } ou null.
function extractResult(stdoutText) {
  let found = null;
  for (const line of String(stdoutText).split(/\r?\n/)) {
    const l = line.trim();
    if (!l || l[0] !== '{') continue;
    let ev;
    try { ev = JSON.parse(l); } catch { continue; }
    if (ev && ev.type === 'result') found = ev;
  }
  if (!found) return null;
  return {
    text: typeof found.result === 'string' ? found.result : '',
    isError: found.is_error === true,
  };
}

function cleanEnv() {
  const env = { ...process.env };
  delete env.ANTHROPIC_API_KEY; // force l'abonnement
  return env;
}

const NOT_FOUND_MESSAGE = 'Claude Code introuvable : installe-le puis connecte-toi (voir README)';

// Emplacements possibles du CLI, dans l'ordre d'essai (fonction pure).
// `file` : chemin absolu à vérifier avant de lancer (absent pour « claude » via le PATH).
// `shell` : un .cmd ne se lance pas avec shell:false sous Node récent.
function candidatePaths(env, platform) {
  const e = env || {};
  const list = [{ command: 'claude', shell: false, file: null }];
  if ((platform || process.platform) !== 'win32') return list;
  if (e.USERPROFILE) {
    const exe = path.join(e.USERPROFILE, '.local', 'bin', 'claude.exe');
    list.push({ command: exe, shell: false, file: exe });
  }
  if (e.APPDATA) {
    const cmd = path.join(e.APPDATA, 'npm', 'claude.cmd');
    list.push({ command: cmd, shell: true, file: cmd });
  }
  return list;
}

// Lance le CLI, retourne le texte du résultat ou rejette avec une Error.
function runClaude({ pngBase64, model, prompt, timeoutMs, context, onQuota }) {
  const args = buildArgs(model);
  const input = buildInput(pngBase64, prompt, context);
  const limit = timeoutMs || TIMEOUT_MS;
  // Les chemins absolus inexistants sont écartés d'emblée (un .cmd manquant ne renverrait pas ENOENT).
  const candidates = candidatePaths(process.env, process.platform)
    .filter((c) => !c.file || fs.existsSync(c.file));

  function attempt(i) {
    if (i >= candidates.length) return Promise.reject(new Error(NOT_FOUND_MESSAGE));
    const cand = candidates[i];
    return new Promise((resolve, reject) => {
      let child;
      let out = '';
      let err = '';
      let done = false;
      const finish = (fn, val) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        fn(val);
      };

      try {
        if (cand.shell) {
          // Chemin entre guillemets, arguments sans espace ni caractère spécial : une seule chaîne de commande.
          child = spawn(`"${cand.command}" ${args.join(' ')}`, [], { windowsHide: true, shell: true, env: cleanEnv() });
        } else {
          child = spawn(cand.command, args, { windowsHide: true, shell: false, env: cleanEnv() });
        }
      } catch (e) {
        if (e.code === 'ENOENT') return resolve(attempt(i + 1));
        return reject(e);
      }

      const timer = setTimeout(() => {
        try { child.kill(); } catch { /* déjà terminé */ }
        finish(reject, new Error('Délai dépassé (120 s)'));
      }, limit);

      child.on('error', (e) => {
        if (e.code === 'ENOENT') {
          done = true;
          clearTimeout(timer);
          return resolve(attempt(i + 1));
        }
        finish(reject, new Error(e.message));
      });
      child.stdout.on('data', (d) => { out += d.toString('utf8'); });
      child.stderr.on('data', (d) => { err += d.toString('utf8'); });
      child.stdin.on('error', () => { /* le process peut fermer stdin plus tôt */ });
      child.on('close', (code) => {
        if (typeof onQuota === 'function') {
          try {
            const quota = extractQuota(out);
            if (quota) onQuota(quota);
          } catch { /* non bloquant */ }
        }
        const res = extractResult(out);
        if (res && !res.isError) return finish(resolve, res.text);
        if (res && res.isError) return finish(reject, new Error(res.text || 'Erreur Claude'));
        const detail = (err.trim() || `code ${code}`).slice(0, 200);
        finish(reject, new Error('Pas de résultat : ' + detail));
      });

      child.stdin.write(input);
      child.stdin.end();
    });
  }

  return attempt(0);
}

module.exports = {
  TIMEOUT_MS, NOT_FOUND_MESSAGE, buildArgs, buildInput, extractResult, extractQuota, candidatePaths, runClaude,
};
