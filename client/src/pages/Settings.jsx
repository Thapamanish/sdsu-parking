import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function usePersistedState(key, defaultValue) {
  const [value, setValue] = useState(() => {
    const saved = localStorage.getItem(key);
    return saved !== null ? JSON.parse(saved) : defaultValue;
  });

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}
function Toggle({ value, onChange }) {
  return (
    <div
      onClick={() => onChange(!value)}
      className="w-12 h-6 rounded-full flex items-center px-1 cursor-pointer transition-all duration-300"
      style={{ background: value ? "#3B82F6" : "#334155" }}
    >
      <motion.div
        className="w-4 h-4 rounded-full bg-white shadow"
        animate={{ x: value ? 24 : 0 }}
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
      />
    </div>
  );
}

function SettingRow({ label, sub, children }) {
  return (
    <div
      className="flex items-center justify-between py-4 border-b"
      style={{ borderColor: "#1E293B" }}
    >
      <div>
        <p className="text-white text-sm font-medium">{label}</p>
        {sub && <p className="text-slate-500 text-xs mt-0.5">{sub}</p>}
      </div>
      {children}
    </div>
  );
}

function Section({ title, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl px-4 py-2"
      style={{ background: "#1E293B" }}
    >
      <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest pt-3 pb-1">
        {title}
      </p>
      {children}
    </motion.div>
  );
}

export default function Settings() {
  const [notifications, setNotifications] = usePersistedState("notif", true);
  const [lowSpotAlert, setLowSpotAlert] = usePersistedState("lowspot", true);
  const [autoRefresh, setAutoRefresh] = usePersistedState("autorefresh", true);
  const [threshold, setThreshold] = usePersistedState("threshold", 10);
  const [selectedLot, setSelectedLot] = usePersistedState("lot", "P14");

  const lots = ["P14", "P2", "P7", "P3"];

  return (
    <div className="min-h-screen p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="pt-4">
        <p className="text-slate-400 text-sm">Preferences</p>
        <h1 className="text-white text-2xl font-bold">Settings</h1>
      </div>

      {/* Lot selector */}
      <Section title="Parking Lot">
        <div className="grid grid-cols-2 gap-2 py-3">
          {lots.map((lot) => (
            <button
              key={lot}
              onClick={() => setSelectedLot(lot)}
              className="py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
              style={{
                background: selectedLot === lot ? "#3B82F6" : "#0F172A",
                color: selectedLot === lot ? "#fff" : "#475569",
                border:
                  selectedLot === lot
                    ? "1px solid #3B82F6"
                    : "1px solid #1E293B",
              }}
            >
              Lot {lot}
            </button>
          ))}
        </div>
      </Section>

      {/* Notifications */}
      <Section title="Notifications">
        <SettingRow
          label="Push notifications"
          sub="Get notified about lot status"
        >
          <Toggle value={notifications} onChange={setNotifications} />
        </SettingRow>
        <SettingRow
          label="Low spot alert"
          sub={`Alert when below ${threshold} spots`}
        >
          <Toggle value={lowSpotAlert} onChange={setLowSpotAlert} />
        </SettingRow>

        {/* Threshold slider */}
        {lowSpotAlert && (
          <div className="py-4">
            <div className="flex justify-between text-xs text-slate-400 mb-2">
              <span>Alert threshold</span>
              <span className="text-blue-400 font-semibold">
                {threshold} spots
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={50}
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full accent-blue-500"
            />
          </div>
        )}
      </Section>

      {/* App */}
      <Section title="App">
        <SettingRow label="Auto refresh" sub="Update count every 5 seconds">
          <Toggle value={autoRefresh} onChange={setAutoRefresh} />
        </SettingRow>
        <SettingRow label="Version" sub="Smart Parking v1.0.0">
          <span className="text-slate-500 text-xs">SDSU CS576</span>
        </SettingRow>
      </Section>
    </div>
  );
}
