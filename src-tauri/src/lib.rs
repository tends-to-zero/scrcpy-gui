use std::process::{Command, Stdio};

#[tauri::command]
fn adb_list_devices() -> String {
    let output = Command::new("adb")
        .arg("devices")
        .output()
        .expect("Failed to run adb");

    String::from_utf8_lossy(&output.stdout).to_string()
}

#[tauri::command]
fn start_scrcpy(device_id: String) -> String {
    let result = Command::new("scrcpy")
        .args(["-s", &device_id])
        .stdout(Stdio::null()) 
        .stderr(Stdio::null())
        .spawn();

    match result {
        Ok(_) => format!("Scrcpy started for device: {}", device_id),
        Err(e) => format!("Failed to start scrcpy: {}", e),
    }
}

#[tauri::command]
fn adb_get_model(device_id: String) -> String {
    let output = Command::new("adb")
        .args(["-s", &device_id, "shell", "getprop", "ro.product.model"])
        .output()
        .expect("Failed to get model");

    String::from_utf8_lossy(&output.stdout).to_string()
}

#[tauri::command]
fn adb_get_battery(device_id: String) -> String {
    let output = Command::new("adb")
        .args(["-s", &device_id, "shell", "dumpsys", "battery"])
        .output()
        .expect("Failed to get battery info");

    String::from_utf8_lossy(&output.stdout).to_string()
}

#[tauri::command]
fn adb_connect(ip: String, port: String) -> String {
    let target = format!("{}:{}", ip, port);

    let output = Command::new("adb")
        .args(["connect", &target])
        .output()
        .expect("Failed to run adb connect");

    String::from_utf8_lossy(&output.stdout).to_string()
}



pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            adb_list_devices,
            adb_get_model,
            adb_get_battery,
            adb_connect,
            start_scrcpy
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
