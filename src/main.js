'use strict';
// Quasper : appli de fond (tray). Ctrl+M analyse l'écran, Ctrl+I affiche/masque la réponse.

const path = require('path');
const {
  app, Tray, Menu, nativeImage, globalShortcut, desktopCapturer, screen, Notification,
} = require('electron');
const { PROMPT, parseAnswer } = require('./answer');
const { runClaude } = require('./claude');
const { trayIconBitmap, SIZE } = require('./icon');
const settingsStore = require('./settings');
const { pickModel, AUTO_THRESHOLD } = require('./model');
const { loadCourses, buildContext } = require('./courses');
const { createOverlay } = require('./overlay');

if (!app.requestSingleInstanceLock()) {
  app.quit();
}

// Pas de fenêtre ouverte : on reste en vie.
app.on('window-all-closed', () => { /* rien */ });

let tray = null;
let overlay = null;
let settings = { ...settingsStore.DEFAULTS };
let settingsFile = '';
let busy = false;
let hasAnswer = false;
let userHidden = false; // masqué par Ctrl+I : rien ne réaffiche la fenêtre à part Ctrl+I
let status = 'Prêt';
let shortcutProblems = [];
let courseContext = ''; // fiches de cours, chargées une fois au démarrage

function modelLine() {
  const now = Date.now();
  const used = pickModel(settings.model, settings.quota, now);
  const q = settings.quota;
  const quotaText = q && q.resetAt > now ? Math.round(q.ratio * 100) + ' %' : '?';
  return `Modèle : ${used}${settings.model === 'auto' ? ' (auto)' : ''} · quota 5 h : ${quotaText}`;
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function notify(title, body) {
  try { new Notification({ title, body }).show(); } catch { /* ignoré */ }
}

function loginArgs() {
  return app.isPackaged ? [] : [app.getAppPath()];
}

function isLoginEnabled() {
  try {
    return app.getLoginItemSettings({ path: process.execPath, args: loginArgs() }).openAtLogin;
  } catch {
    return false;
  }
}

function updateTray() {
  if (!tray) return;
  // Infobulle : uniquement le nom (demande de Paul). L'état passe dans le menu (clic droit).
  tray.setToolTip('Quasper');
  const infos = [];
  if (status) infos.push(status);
  infos.push(modelLine());
  if (shortcutProblems.length) infos.push('Raccourci indisponible : ' + shortcutProblems.join(', '));

  const menu = Menu.buildFromTemplate([
    ...infos.map((t) => ({ label: t.slice(0, 120), enabled: false })),
    ...(infos.length ? [{ type: 'separator' }] : []),
    { label: 'Analyser l\'écran (Ctrl+M ou Alt+X)', click: () => analyze(), enabled: !busy },
    { label: 'Afficher / masquer (Ctrl+I ou Alt+W)', click: () => toggleOverlay() },
    { type: 'separator' },
    {
      label: 'Modèle',
      submenu: settingsStore.MODELS.map((m) => ({
        label: m === 'auto' ? `auto (opus, sonnet dès ${Math.round(AUTO_THRESHOLD * 100)} %)` : m,
        type: 'radio',
        checked: settings.model === m,
        click: () => {
          settings.model = m;
          settingsStore.save(settingsFile, settings);
          updateTray();
        },
      })),
    },
    {
      label: 'Lancer au démarrage de Windows',
      type: 'checkbox',
      checked: isLoginEnabled(),
      click: (item) => {
        app.setLoginItemSettings({
          openAtLogin: item.checked,
          path: process.execPath,
          args: loginArgs(),
        });
        updateTray();
      },
    },
    { type: 'separator' },
    { label: 'Quitter', click: () => app.quit() },
  ]);
  tray.setContextMenu(menu);
}

function setStatus(s) {
  status = s;
  updateTray();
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
  setStatus('Analyse…');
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
      setStatus(`Dernière réponse (${model}) : ` + res.display.replace(/\n/g, ' | '));
    } else {
      await present('∅');
      setStatus('Aucun QCM détecté');
    }
  } catch (e) {
    hasAnswer = true;
    await present('!');
    setStatus('Erreur : ' + (e && e.message ? e.message : String(e)));
  } finally {
    busy = false;
    updateTray();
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
    ['Alt+X', 'Alt+X', () => analyze()],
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
  registerShortcuts();
  updateTray();
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});

app.on('before-quit', () => {
  if (overlay) overlay.destroy();
});
