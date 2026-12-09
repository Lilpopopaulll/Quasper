'use strict';
// Mini-fenêtre de réponse, coin bas droit de l'écran principal. Ne vole jamais le focus.

const path = require('path');
const { BrowserWindow, screen } = require('electron');
const { overlayBounds, overlayWidth, overlayHeight } = require('./answer');

const MARGIN = 8;

function createOverlay() {
  let text = '–';
  const win = new BrowserWindow({
    width: overlayWidth(text),
    height: overlayHeight(text),
    frame: false,
    transparent: true,
    resizable: false,
    skipTaskbar: true,
    focusable: false,
    alwaysOnTop: true,
    show: false,
    hasShadow: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, 'preload.js'),
    },
  });
  win.setAlwaysOnTop(true, 'screen-saver');
  win.setIgnoreMouseEvents(true);

  const ready = new Promise((resolve) => win.webContents.once('did-finish-load', resolve));
  win.loadFile(path.join(__dirname, 'overlay.html'));

  function place() {
    const wa = screen.getPrimaryDisplay().workArea;
    win.setBounds(overlayBounds(wa, overlayWidth(text), overlayHeight(text), MARGIN));
  }

  async function setText(value) {
    text = String(value);
    await ready;
    win.webContents.send('overlay-text', text);
    place();
  }

  async function show(value) {
    if (value !== undefined) await setText(value);
    else place();
    win.showInactive();
    win.setAlwaysOnTop(true, 'screen-saver');
  }

  return {
    setText,
    show,
    hide: () => win.hide(),
    isVisible: () => win.isVisible(),
    getText: () => text,
    destroy: () => { if (!win.isDestroyed()) win.destroy(); },
  };
}

module.exports = { createOverlay };
