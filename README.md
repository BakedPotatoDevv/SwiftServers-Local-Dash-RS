Notice: This Repository was build Entirely with Claude just to experiement


# SwiftServers Local Dash

A small desktop program that opens the SwiftServers panel
(https://panel.swiftservers.org) in its own window — no browser tabs, no
address bar, no browser UI around it. Just the panel, like an installed
app.

## Quick start (no install)

Double-click `launch-swiftservers.bat`. It launches Microsoft Edge in
"app mode" (`--app`), which opens the panel in a window with no tabs or
browser chrome. Nothing to install.

## Packaged app (Electron)

If you want a real program you can move to another PC or pin to the
taskbar, use the Electron wrapper in `electron/`.

```powershell
cd electron
npm install
npm start
```

This opens the same panel in a native Electron window (Chromium under the
hood, but no tabs, menu bar, or address bar).

### Build an .exe

```powershell
npm install --save-dev electron-builder
npm run dist
```

The installer appears in `electron/dist/`.

## Behaviour

- External links (anything not on `panel.swiftservers.org`) open in your
  default browser instead of inside the app.
- Closing the window quits the program.

## Files

- `launch-swiftservers.bat` — zero-install Edge app-mode launcher
- `electron/package.json` — app metadata and start script
- `electron/main.js` — Electron window that loads the panel
- `electron/preload.js` — preload script (context isolation on, nothing
  exposed to the website by design)
