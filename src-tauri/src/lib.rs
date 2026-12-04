//! ANATOMIA desktop shell.
//!
//! The atlas runs entirely in the webview. The Rust side exists to host that
//! webview in a native window and to leave room for native work (file dialogs for
//! licensed GLB assets, local dataset access) without coupling it to the renderer.

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .setup(|_app| {
            #[cfg(debug_assertions)]
            println!("ANATOMIA desktop shell starting");
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running ANATOMIA");
}
