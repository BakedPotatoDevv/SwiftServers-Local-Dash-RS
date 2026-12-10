
@echo off
setlocal

set "TARGET=%~dp0target\release\swiftservers-local-dash.exe"
set "SHORTCUT=%~dp0SwiftServers Local Dashboard.lnk"

if not exist "%TARGET%" (
    echo [ERROR] Target executable not found:
    echo %TARGET%
    pause
    exit /b 1
)

powershell -NoProfile -ExecutionPolicy Bypass -Command ^
    "$ws = New-Object -ComObject WScript.Shell; " ^
    "$shortcut = $ws.CreateShortcut('%SHORTCUT%'); " ^
    "$shortcut.TargetPath = '%TARGET%'; " ^
    "$shortcut.WorkingDirectory = Split-Path '%TARGET%'; " ^
    "$shortcut.Save()"

if errorlevel 1 (
    echo [ERROR] Failed to create shortcut.
    pause
    exit /b 1
)

echo [SUCCESS] Shortcut created:
echo %SHORTCUT%

endlocal
