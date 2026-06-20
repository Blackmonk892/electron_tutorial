const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("api", {
  reportCount: (Value) => ipcRenderer.send("counter:changed", value),
});
