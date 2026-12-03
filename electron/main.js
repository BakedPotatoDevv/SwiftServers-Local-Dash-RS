const { app, BrowserWindow, shell } = require('electron')
const path = require('node:path')

const PANEL_URL = 'https://panel.swiftservers.org'

function createWindow() {
  const win = new BrowserWindow({
    title: 'SwiftServers Local Dash',
    width: 1366,
    height: 768,
    minWidth: 900,
    minHeight: 600,
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  // Identify as a regular browser so the panel doesn't treat us oddly.
  win.webContents.setUserAgent(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 ' +
    '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  )

  win.loadURL(PANEL_URL)

  // Pop-ups / links that leave the panel: open in the default browser,
  // never inside this window.
  win.webContents.setWindowOpenHandler(({ url }) => {
    try {
      const target = new URL(url)
      const panelOrigin = new URL(PANEL_URL).origin
      if (target.origin !== panelOrigin) {
        shell.openExternal(url)
      }
    } catch {
      // Not a URL we can parse — open externally just in case.
      try {
        shell.openExternal(url)
      } catch {}
    }
    return { action: 'deny' }
  })

  win.once('ready-to-show', () => {
    win.show()
  })
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow()
  }
})
