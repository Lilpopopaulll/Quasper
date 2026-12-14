'use strict';
// Quasper : appli de fond (tray). Ctrl+M ou Alt+A analyse l'écran, Ctrl+I ou Alt+W affiche/masque la réponse.

const fs = require('fs');
const path = require('path');
const {
  app, Tray, Menu, nativeImage, globalShortcut, desktopCapturer, screen, Notification,
} = require('electron');
const { PROMPT, parseAnswer } = require('./answer');
const { runClaude } = require('./claude');
const { trayIconBitmap, SIZE } = require('./icon');
const settingsStore = require('./settings');
const { pickModel } = require('./model');
const { loadCourses, buildContext } = require('./courses');
const { createOverlay } = require('./overlay');

// « Quitter Quasper.vbs » relance l'appli avec --quit : l'instance en cours se ferme.
const QUIT_ARG = '--quit';
if (!app.requestSingleInstanceLock() || process.argv.includes(QUIT_ARG)) {
  app.quit();
}
app.on('second-instance', (_event, argv) => {
  if (argv.includes(QUIT_ARG)) app.quit();
});

// Pas de fenêtre ouverte : on reste en vie.
app.on('window-all-closed', () => { /* rien */ });

let tray = null;
let overlay = null;
let settings = { ...settingsStore.DEFAULTS };
let settingsFile = '';
let busy = false;
let hasAnswer = false;
let userHidden = false; // masqué par Ctrl+I : rien ne réaffiche la fenêtre à part Ctrl+I
let shortcutProblems = [];
let courseContext = ''; // fiches de cours, chargées une fois au démarrage

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function notify(title, body) {
  try { new Notification({ title, body }).show(); } catch { /* ignoré */ }
}

// Le menu n'affiche pas les erreurs : la dernière est gardée dans %APPDATA%\Quasper\erreur.txt.
function logError(message) {
  try {
    fs.writeFileSync(path.join(app.getPath('userData'), 'erreur.txt'),
      `${new Date().toLocaleString('fr-FR')} : ${message}\n`, 'utf8');
  } catch { /* non bloquant */ }
}

async function captureScreen() {
  const display = screen.getDisplayNearestPoint(screen.getCursorScreenPoint());
  const sf = display.scaleFactor || 1;
  const thumbnailSize = {
    width: Math.round(display.size.width * sf),
    height: Math.round(display.size.height * sf),
  };
  const sources = await desktopCapturer.getSources({ types: ['screen'], thumbnailSize });
  if (!sources.length) throw new Error('Aucune source d\'écran');
  const source = sources.find((s) => s.display_id === String(display.id)) || sources[0];
  return source.thumbnail.toPNG();
}

// Nouveau contenu : affiché, sauf si la fenêtre est masquée (il est alors gardé pour Ctrl+I).
async function present(value) {
  if (userHidden) await overlay.setText(value);
  else await overlay.show(value);
}

async function analyze() {
  if (busy) return;
  busy = true;
  let png;
  try {
    const wasVisible = overlay.isVisible();
    if (wasVisible) {
      overlay.hide();
      await sleep(80);
    }
    try {
      png = await captureScreen();
    } finally {
      // Toujours remplacer l'ancienne réponse par « … », même fenêtre masquée :
      // un Ctrl+I pendant l'analyse montre « … », jamais la réponse précédente.
      hasAnswer = true;
      await present('…');
    }

    const model = pickModel(settings.model, settings.quota);
    const text = await runClaude({
      pngBase64: png.toString('base64'),
      model,
      prompt: PROMPT,
      context: courseContext,
      onQuota: (quota) => {
        settings.quota = quota;
        settingsStore.save(settingsFile, settings);
      },
    });
    const res = parseAnswer(text);
    hasAnswer = true;
    if (res.found) {
      await present(res.display);
    } else {
      await present('∅');
    }
  } catch (e) {
    hasAnswer = true;
    await present('!');
    logError(e && e.message ? e.message : String(e));
  } finally {
    busy = false;
  }
}

async function toggleOverlay() {
  userHidden = overlay.isVisible();
  if (userHidden) {
    overlay.hide();
  } else if (hasAnswer) {
    await overlay.show();
  } else {
    await overlay.show('–');
  }
}

function registerShortcuts() {
  const defs = [
    ['CommandOrControl+M', 'Ctrl+M', () => analyze()],
    ['CommandOrControl+I', 'Ctrl+I', () => toggleOverlay()],
    ['Alt+A', 'Alt+A', () => analyze()],
    ['Alt+W', 'Alt+W', () => toggleOverlay()],
  ];
  shortcutProblems = [];
  for (const [accel, label, fn] of defs) {
    let ok = false;
    try { ok = globalShortcut.register(accel, fn); } catch { ok = false; }
    if (!ok) shortcutProblems.push(label);
  }
  if (shortcutProblems.length) {
    notify('Quasper', 'Raccourci déjà pris par une autre application : ' + shortcutProblems.join(', '));
  }
}

app.whenReady().then(() => {
  settingsFile = path.join(app.getPath('userData'), 'settings.json');
  settings = settingsStore.load(settingsFile);
  courseContext = buildContext(loadCourses(path.join(__dirname, '..', 'cours')));

  overlay = createOverlay();

  const icon = nativeImage.createFromBitmap(trayIconBitmap(), {
    width: SIZE, height: SIZE, scaleFactor: 2.0,
  });
  tray = new Tray(icon);
  // Menu minimaliste : le nom et « Prêt », l'utilisation est dans le README.
  tray.setToolTip('Quasper');
  tray.setContextMenu(Menu.buildFromTemplate([{ label: 'Quasper · Prêt', enabled: false }]));
  registerShortcuts();
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('before-quit', () => {
  if (overlay) overlay.destroy();
});
