const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('bookmarkPopup', {
  onState: (callback) => ipcRenderer.on('bookmark-popup:state', (_event, state) => callback(state)),
  save: (values) => ipcRenderer.invoke('bookmark-popup:save', values),
  remove: () => ipcRenderer.invoke('bookmark-popup:remove'),
  close: () => ipcRenderer.invoke('bookmark-popup:close'),
  resize: (height) => ipcRenderer.send('bookmark-popup:resize', height)
})
