'use strict';
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('overlay', {
  onText: (cb) => ipcRenderer.on('overlay-text', (_event, text) => cb(text)),
});
