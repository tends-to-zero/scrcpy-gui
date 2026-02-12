import React, { useCallback, useEffect, useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import { invoke } from "@tauri-apps/api/core";

function parseDeviceIds(raw) {
  return raw
    .split("\n")
    .slice(1) // skip "List of devices attached"
    .filter((line) => line.includes("device") && !line.includes("offline"))
    .map((line) => {
      const id = line.split("\t")[0].trim();
      const connection = id.includes(":") ? "WiFi" : "USB";
      return { id, connection };
    });
}

function parseBattery(raw) {
  let level = 0;
  raw.split("\n").forEach((line) => {
    line = line.trim(); // remove leading spaces
    if (line.startsWith("level:")) {
      const val = line.split(":")[1]?.trim();
      if (val) level = parseInt(val, 10);
    }
  });
  return level; 
}

export default function App() {
  const [devices, setDevices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDevice, setSelectedDevice] = useState(null);

  const loadDevices = useCallback(async () => {
    setLoading(true);
    try {
      const rawList = await invoke("adb_list_devices");
      const ids = parseDeviceIds(rawList);

      const deviceData = [];

      for (const d of ids) {
        const modelRaw = await invoke("adb_get_model", { deviceId: d.id });
        const batteryRaw = await invoke("adb_get_battery", { deviceId: d.id });

        deviceData.push({
          id: d.id,
          name: modelRaw.trim(),
          battery: parseBattery(batteryRaw),
          connection: d.connection,
        });
      }

      setDevices(deviceData);
      // Update selected device: if disconnected, select first available or null
      setSelectedDevice((prevSelected) => {
        if (!prevSelected) {
          return deviceData.length > 0 ? deviceData[0] : null;
        }
        
        // Check if the previously selected device is still in the list
        const stillConnected = deviceData.some((d) => d.id === prevSelected.id);
        if (stillConnected) {
          return prevSelected;
        }

        return deviceData.length > 0 ? deviceData[0] : null;
      });
    } catch (err) {
      console.error("Failed to load devices:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDevices();
    // Poll for device changes every 3 seconds to detect disconnections
    const interval = setInterval(loadDevices, 3000);
    return () => clearInterval(interval);
  }, [loadDevices]);

  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <Sidebar devices={devices} loading={loading} selectedDevice={selectedDevice} setSelectedDevice={setSelectedDevice} />
      <Dashboard selectedDevice={selectedDevice} />
    </div>
  );
}
