// Windows and Mac app: a window around the same game files that the web page uses.
const { app, BrowserWindow, Menu, session } = require('electron');
const { join } = require('node:path');

if (!app.requestSingleInstanceLock()) app.quit();
else app.whenReady().then(() => {
  // No shortcuts at all, so little hands can't quit, reload or zoom. A Mac always needs one menu.
  Menu.setApplicationMenu(process.platform === 'darwin'
    ? Menu.buildFromTemplate([{ label: 'Baby Smash', submenu: [{ label: 'Quit Baby Smash', click: () => app.quit() }] }]) : null);
  // The game is fully offline: refuse every internet request.
  session.defaultSession.webRequest.onBeforeRequest({ urls: ['http://*/*', 'https://*/*', 'ws://*/*', 'wss://*/*'] }, (_, done) => done({ cancel: true }));
  const win = new BrowserWindow({ width: 1200, height: 800, minWidth: 360, minHeight: 480, show: false, backgroundColor: '#fff6e0',
    icon: join(__dirname, 'build', 'icon.png'), webPreferences: { spellcheck: false } });
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  win.webContents.on('will-navigate', e => e.preventDefault());
  win.once('ready-to-show', () => { win.maximize(); win.show(); });
  // While playing, stay above everything else. The game leaves full screen by itself when a grown-up holds Esc.
  win.on('enter-html-full-screen', () => win.setAlwaysOnTop(true, 'screen-saver'));
  win.on('leave-html-full-screen', () => win.setAlwaysOnTop(false));
  app.on('second-instance', () => { if (win.isMinimized()) win.restore(); win.focus(); });
  win.loadFile(join(__dirname, 'game', 'index.html'));
});
app.on('window-all-closed', () => app.quit());
