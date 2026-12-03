@echo off
setlocal EnableExtensions

REM SwiftServers Local Dash
REM Opens the SwiftServers panel in its own window with no browser
REM tabs or address bar (Edge "app mode").
REM ---------------------------------------------------------------------------

set "EDGE_X86=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
set "EDGE_X64=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"

if exist "%EDGE_X64%" (
    set "EDGE=%EDGE_X64%"
) else if exist "%EDGE_X86%" (
    set "EDGE=%EDGE_X86%"
) else (
    set "EDGE=msedge"
)

start "" "%EDGE%" --app="https://panel.swiftservers.org" --new-window
