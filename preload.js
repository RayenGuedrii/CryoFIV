const { contextBridge, ipcRenderer } = require('electron');

// API securisee exposee a la fenetre (window.cryoDB)
contextBridge.exposeInMainWorld('cryoDB', {
  read: () => ipcRenderer.invoke('db:read'),
  write: (payload) => ipcRenderer.invoke('db:write', payload),
  path: () => ipcRenderer.invoke('db:path'),
  importFile: () => ipcRenderer.invoke('db:importFile'),
  exportFile: (aoa) => ipcRenderer.invoke('db:exportFile', aoa)
});
