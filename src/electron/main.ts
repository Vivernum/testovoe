import { app, BrowserWindow, ipcMain } from 'electron';
import path from 'path';
import fs from 'fs';
import { isDev } from './utils.js';
import { getDataPath, getPreloadPath } from './pathResolver.js';

const getCatalog = async () => {
  try {
    const dataPath = getDataPath();

    const rawData = await fs.promises.readFile(dataPath, { encoding: 'utf-8' });
    const result: TData = JSON.parse(rawData);
    return result;
  } catch (err) {
    console.log(err);
  }
}

app.whenReady().then(() => {
  ipcMain.handle('get-catalog', getCatalog);
  const mainWindow = new BrowserWindow({
    webPreferences: {
      preload: getPreloadPath(),
    }
  });

  if(isDev()) {
    mainWindow.loadURL('http://localhost:5123');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(app.getAppPath(), '/dist-vue/index.html'));
  }
});

