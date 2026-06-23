const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  reportCount: (value) => ipcRenderer.send("counter:changed", value),
});
