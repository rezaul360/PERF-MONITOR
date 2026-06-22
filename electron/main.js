import { app, BrowserWindow, ipcMain, dialog } from "electron";
import path from "path";
import { fileURLToPath } from "url";
import si from "systeminformation";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function createWindow() {
  const win = new BrowserWindow({
    width: 1600,
    height: 1000,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, "preload.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });
  if (!app.isPackaged) {
    win.webContents.openDevTools();
    win.loadURL("http://localhost:5173");
  } else {
    win.loadFile(path.join(__dirname, "../dist/index.html"));
  }
}

ipcMain.handle("system-info", async () => {
  const [
    cpuLoad,
    mem,
    cpuTemp,
    cpu,
    time,
    os,
    graphics,
    disks,
    netStats,
    netInterfaces,
  ] = await Promise.all([
    si.currentLoad(),
    si.mem(),
    si.cpuTemperature(),
    si.cpu(),
    si.time(),
    si.osInfo(),
    si.graphics(),
    si.fsSize(),
    si.networkStats(),
    si.networkInterfaces(),
  ]);

  return {
    cpuName: `${cpu.manufacturer} ${cpu.brand}`,
    cpuUsage: cpuLoad.currentLoad.toFixed(1),

    memoryUsage: ((mem.used / mem.total) * 100).toFixed(1),
    totalMemory: (mem.total / 1024 ** 3).toFixed(1),
    usedMemory: (mem.used / 1024 ** 3).toFixed(1),
    freeMemory: (mem.free / 1024 ** 3).toFixed(1),

    temperature: cpuTemp.main || "--",
    cores: cpu.cores,

    uptime: time.uptime,

    gpu:
      graphics.controllers.length > 0
        ? graphics.controllers[0].model
        : "Unknown GPU",

    diskTotal: disks.length > 0 ? (disks[0].size / 1024 ** 3).toFixed(0) : "--",

    diskUsed: disks.length > 0 ? (disks[0].used / 1024 ** 3).toFixed(0) : "--",

    diskUsage: disks.length > 0 ? disks[0].use.toFixed(1) : "--",

    downloadSpeed:
      netStats.length > 0 ? (netStats[0].rx_sec / 1024).toFixed(1) : "0",

    uploadSpeed:
      netStats.length > 0 ? (netStats[0].tx_sec / 1024).toFixed(1) : "0",

    ipAddress: netInterfaces.find((i) => !i.internal)?.ip4 || "N/A",

    networkAdapter: netInterfaces.find((i) => !i.internal)?.iface || "Unknown",
  };
});

ipcMain.handle("processes", async () => {
  const data = await si.processes();

  return data.list
    .sort((a, b) => b.cpu - a.cpu)
    .slice(0, 10)
    .map((p) => ({
      pid: p.pid,
      name: p.name,
      cpu: p.cpu.toFixed(1),
      memory: p.memRss ? (p.memRss / 1024).toFixed(0) : 0,
    }));
});

ipcMain.handle("export-report", async (_, reportData) => {
  const result = await dialog.showSaveDialog({
    defaultPath: "system-report.json",
    filters: [
      {
        name: "JSON",
        extensions: ["json"],
      },
    ],
  });

  if (result.canceled) {
    return false;
  }

  fs.writeFileSync(result.filePath, JSON.stringify(reportData, null, 2));

  return true;
});

app.whenReady().then(createWindow);
