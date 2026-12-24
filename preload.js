const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('desktop', {
  toggleFullscreen: () => ipcRenderer.send('fs'),
  isFullscreen: () => ipcRenderer.sendSync('isfs'),
  quit: () => ipcRenderer.send('quit')
});
