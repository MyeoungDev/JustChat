const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('bookmarkPopup', {
  onState: (callback) => ipcRenderer.on('bookmark-popup:state', (_event, state) => callback(state)),
  onSaved: (callback) => ipcRenderer.on('bookmark-popup:saved', callback),
  onRemoved: (callback) => ipcRenderer.on('bookmark-popup:removed', callback),
  save: (values) => ipcRenderer.invoke('bookmark-popup:save', values),
  remove: () => ipcRenderer.invoke('bookmark-popup:remove'),
  close: () => ipcRenderer.invoke('bookmark-popup:close')
})
