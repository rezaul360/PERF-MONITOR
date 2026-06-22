# PERF-MONITOR

A modern real-time system monitoring desktop application built with Electron,
React, Tailwind CSS, and SystemInformation.

![PERF-MONITOR](https://img.shields.io/badge/Version-1.0.0-blue)
![Electron](https://img.shields.io/badge/Electron-42.x-green)
![React](https://img.shields.io/badge/React-19.x-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

---

## Overview

PERF-MONITOR is a Windows desktop application that provides real-time system
performance monitoring with a modern dashboard interface.

The application displays live information about:

- CPU Usage
- Memory Usage
- Storage Usage
- GPU Information
- Network Statistics
- Running Processes
- System Uptime

It is designed to be lightweight, responsive, and visually appealing.

---

## Features

### Real-Time Monitoring

- Live CPU usage tracking
- Live RAM usage tracking
- Live storage monitoring
- Live network activity monitoring
- Automatic refresh every few seconds

### CPU Dashboard

- CPU model information
- CPU usage percentage
- CPU core count
- CPU usage history chart
- System uptime

### Memory Dashboard

- Total memory
- Used memory
- Free memory
- Memory usage percentage
- Live RAM chart

### Storage Dashboard

- Total disk size
- Used disk space
- Storage usage percentage

### Graphics Dashboard

- GPU model detection
- Graphics hardware information

### Network Dashboard

- Download speed
- Upload speed
- IP address
- Active network adapter

### Process Manager

- Top CPU-consuming processes
- Search process by name
- Sort by CPU usage
- Sort by RAM usage
- Process details modal

### Reporting

- Export system reports
- Save performance information
- Generate local report files

### Installer

- Windows Setup Installer
- Desktop Shortcut
- Start Menu Integration

---

## Screenshots

### Dashboard

Add your screenshot here:

```
screenshots/dashboard.png
```

### Process Manager

Add your screenshot here:

```
screenshots/process-manager.png
```

---

## Technology Stack

### Frontend

- React
- Tailwind CSS
- Recharts

### Desktop Framework

- Electron

### System Monitoring

- SystemInformation

### Build Tools

- Vite
- Electron Builder

---

## Project Structure

```
perf-monitor/
│
├── electron/
│   ├── main.js
│   └── preload.cjs
│
├── src/
│   ├── components/
│   │   ├── CpuCard.jsx
│   │   ├── MemoryCard.jsx
│   │   ├── StorageCard.jsx
│   │   ├── GPUCard.jsx
│   │   ├── NetworkCard.jsx
│   │   ├── ProcessCard.jsx
│   │   ├── ProcessModal.jsx
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   └── Toast.jsx
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── dist/
├── release/
├── package.json
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/your-username/perf-monitor.git
cd perf-monitor
```

### Install Dependencies

```bash
npm install
```

### Run Development Mode

```bash
npm run dev
```

In another terminal:

```bash
npm start
```

---

## Build Application

### Create Production Build

```bash
npm run build
```

### Generate Installer

```bash
npm run dist
```

Generated installer:

```
release/PERF-MONITOR Setup 1.0.0.exe
```

---

## Version

### v1.0.0

Completed Features:

- Real-Time Monitoring
- CPU Dashboard
- Memory Dashboard
- Storage Dashboard
- GPU Dashboard
- Network Dashboard
- Process Manager
- Search & Sort
- Process Modal
- Report Export
- Windows Installer

---

## Future Roadmap

Planned Features:

- Dark / Light Theme
- System Tray Support
- Start With Windows
- Performance Alerts
- Settings Page
- Auto Update Checker
- Advanced Analytics
- Historical Performance Logs
- Portable Build

---

## Author

Rezaul Karim

GitHub: https://github.com/your-username

---

## License

This project is licensed under the MIT License.

Feel free to use, modify, and distribute this project.
# PERF-MONITOR
