#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

use tauri::{webview::NewWindowResponse, WebviewUrl, WebviewWindowBuilder};
use url::Url;

const PANEL_URL: &str = "https://panel.swiftservers.org";
const WINDOW_TITLE: &str = "SwiftServers Local Dash";

fn main() {
    tauri::Builder::default()
        .setup(|app| {
            let panel_origin = Url::parse(PANEL_URL)
                .expect("PANEL_URL must be a valid URL")
                .origin();

            WebviewWindowBuilder::new(
                app,
                "main",
                WebviewUrl::External(PANEL_URL.parse().expect("PANEL_URL must be a valid URL")),
            )
            .title(WINDOW_TITLE)
            .inner_size(1366.0, 768.0)
            .min_inner_size(900.0, 600.0)
            // Auth providers commonly redirect to an origin other than the
            // panel. Keep ordinary web navigation in this webview, matching
            // Electron's top-level navigation behavior. Non-web schemes are
            // blocked so the page cannot dispatch arbitrary OS handlers.
            .on_navigation(|url| matches!(url.scheme(), "http" | "https"))
            // Match Electron's window.open policy: deny popups, opening
            // off-site HTTP(S) destinations in the user's default browser.
            .on_new_window(move |url, _features| {
                if url.origin() != panel_origin && matches!(url.scheme(), "http" | "https") {
                    let _ = open::that(url.as_str());
                }
                NewWindowResponse::Deny
            })
            .build()?;

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("failed to run SwiftServers Local Dash");
}
