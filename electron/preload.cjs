const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("electron", {
  getSystemInfo: () => ipcRenderer.invoke("system-info"),
  getProcesses: () => ipcRenderer.invoke("processes"),

  exportReport: (data) => ipcRenderer.invoke("export-report", data),
});
