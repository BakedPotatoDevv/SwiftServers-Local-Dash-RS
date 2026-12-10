# SwiftServers Local Dash

This repository is a fork of [Tobias86825/SwiftServers-Local-Dash](https://github.com/Tobias86825/SwiftServers-Local-Dash), migrated from Electron to Rust/Tauri.

A small native Rust desktop wrapper for the SwiftServers panel at
https://panel.swiftservers.org. The panel itself is served remotely; this
project provides a lightweight Windows window using the system WebView2
runtime instead of shipping Electron and a separate Chromium runtime.

## Build the executable

Install the Rust toolchain and the [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools/)
with the **Desktop development with C++** workload. Windows 11 normally
includes the WebView2 Runtime; other supported Windows installations may
need the [Evergreen WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/).

From the repository root:

```powershell
cargo build --release
```

The executable is created at:

```text
target/release/swiftservers-local-dash.exe
```

The executable requires WebView2 Runtime to be present on the destination
computer and an internet connection to load the panel.

### Create a desktop shortcut

After building, run `setup.bat` from the repository folder. It creates
`SwiftServers Local Dashboard.lnk` beside the repository, pointing to
`target/release/swiftservers-local-dash.exe`. The batch file creates the
shortcut; it does not build the executable.

For an installable Windows package, install the Tauri CLI once and build with
the bundler:

```powershell
cargo install tauri-cli --version "^2"
cargo tauri build
```

The NSIS installer is written under `target/release/bundle/nsis/`.

## Behaviour

- Opens the panel in a 1366×768 window (minimum 900×600).
- Keeps HTTP(S) redirects—including authentication-provider redirects—inside the app.
- Denies pop-up windows and opens off-site HTTP(S) pop-up targets in the default browser.
- Uses the operating system's WebView2 runtime rather than bundling Chromium.

## Project files

- `src/main.rs` — Rust application and webview navigation policy.
- `Cargo.toml` / `Cargo.lock` — Rust dependencies and reproducible versions.
- `tauri.conf.json` — Tauri window packaging and icon configuration.
- `electron/build/` — retained SwiftServers icon assets used by the Windows build.
