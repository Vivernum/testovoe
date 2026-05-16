const electron = require('electron');

electron.contextBridge.exposeInMainWorld('electronAPI', {
  getCatalog: () => electron.ipcRenderer.invoke('get-catalog'),
} satisfies Window['electronAPI']);