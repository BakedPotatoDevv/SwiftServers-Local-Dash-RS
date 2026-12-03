// Preload script.
//
// Context isolation is on and nothing is exposed to the website by
// design — the panel runs in a sandboxed renderer with no access to
// Node or Electron internals. Add contextBridge bindings here only if
// the panel ever needs to talk to native code.
