import path from "path";
import { app } from "electron";
import { isDev } from "./utils.js";

export function getPreloadPath() {
  return path.join(
    app.getAppPath(),
    isDev() ? '.' : '..',
    'dist-electron/preload.cjs'
  );
};

export function getDataPath() {
  if (!app.isPackaged) {
    return path.join(app.getAppPath(), 'data.json');
  }

  return path.join(process.resourcesPath, 'data.json');
};
