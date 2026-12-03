const { app, BrowserWindow, Menu } = require('electron');
const path = require('path');

app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');

function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({
    width: 440,
    height: 780,
    useContentSize: true,
    autoHideMenuBar: true,
    backgroundColor: '#d9dce0',
    title: 'CD Player',
    icon: path.join(__dirname, 'icon.ico'),
    webPreferences: { backgroundThrottling: false }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
