# ClientDesktop

## Overview
An Electron desktop app that loads the admin web interface inside an embedded browser. The app detects the machine's local IP address and opens the admin URL on port 8000.

## How It Works
- On startup, it scans network interfaces and picks the first non-internal IPv4 address.
- It builds the URL as: http://<LOCAL_IP>:8000/admin
- It opens an Electron window at 1400x900, hides the menu bar, then maximizes the window.

## Dependencies
- electron: runs the desktop app.
- electron-builder: creates distribution packages.

## Scripts
- dev: runs Vite (currently unused because there is no frontend in this repo).
- build: builds the Vite project (currently unused).
- desktop: runs Electron.
- dist: creates a distribution via electron-builder.

## Build Settings
- appId: com.clientdesktop.desktop
- productName: ClientDesktop
- Windows target: portable

## Strengths
- Simple and lightweight: no extra layers or complexity.
- Uses the local LAN to reach the admin panel with minimal setup.

## Caveats
- Assumes the web service is available at port 8000 and path /admin.
- IP selection relies on the first available IPv4 interface, which may be wrong on multi-network devices.
- No handling for load failures or network interruptions.

## Improvement Ideas
- Add a config file to define the port and path.
- Allow choosing a specific network interface or listing available interfaces.
- Add a loading screen and clearer error messages on connection failure.
- Remove or enable Vite scripts based on actual usage.

## Quick Start
1) Install dependencies:
   - npm install
2) Run the app:
   - npm run desktop

## Build & Distribution
1) Install dependencies (if not already):
   - npm install
2) Create a portable Windows build:
   - npm run dist
3) Find the output:
   - dist/ (electron-builder default output directory)

### Build Notes
- The build uses the `electron-builder` configuration in package.json.
- The current Windows target is `portable`. Adjust `build.win.target` if you need MSI/NSIS.
- No frontend assets are bundled here because this app loads a remote web UI.

## Notes
This project does not include frontend code in the repository; it is a wrapper around a web interface running on the local machine or network.

## Author
Mostafa Yehia

Contact: moustafa.yehia.dev@gmail.com
