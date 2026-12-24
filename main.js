const { app, BrowserWindow, shell, ipcMain } = require('electron');
const path = require('path');
if (!app.requestSingleInstanceLock()) app.quit();
let win;
app.on('second-instance', () => { if (win) { if (win.isMinimized()) win.restore(); win.focus(); } });
app.whenReady().then(() => {
  win = new BrowserWindow({ width: 1280, height: 800, useContentSize: true, backgroundColor: '#000000', autoHideMenuBar: true, title: '메아리 루프 · Echo Loop', webPreferences: { preload: path.join(__dirname, 'preload.js') } });
  win.removeMenu();
  win.webContents.setWindowOpenHandler(({ url }) => { if (url.startsWith('https:')) shell.openExternal(url); return { action: 'deny' }; });
  win.webContents.on('before-input-event', (e, i) => {
    if (i.type === 'keyDown' && i.key === 'F11') { win.setFullScreen(!win.isFullScreen()); e.preventDefault(); }
  });
  win.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());
ipcMain.on('fs', () => win.setFullScreen(!win.isFullScreen()));
ipcMain.on('isfs', (e) => { e.returnValue = win.isFullScreen(); });
ipcMain.on('quit', () => app.quit());
