import { app, BrowserWindow } from 'electron';
import path from 'path';
import { isDev } from './utils.js';

type test = string;

app.whenReady().then(() => {
  const mainWindow = new BrowserWindow({});

  if(isDev()) {
    mainWindow.loadURL('http://localhost:5123');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(app.getAppPath(), '/dist-vue/index.html'));
  }
});

