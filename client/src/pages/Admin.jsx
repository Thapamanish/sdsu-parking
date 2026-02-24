import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useParking } from "../hooks/useParking";

const ADMIN_PASSWORD = "sdsu576";

function EventBadge({ type }) {
  return (
    <span
      className="text-xs font-semibold px-2 py-0.5 rounded-full"
      style={{
        background: type === "entry" ? "#22C55E22" : "#EF444422",
        color: type === "entry" ? "#22C55E" : "#EF4444",
      }}
    >
      {type === "entry" ? "↑ Entry" : "↓ Exit"}
    </span>
  );
}

function StatCard({ label, value, color }) {
  return (
    <div
      className="rounded-2xl p-4 flex flex-col gap-1"
      style={{ background: "#0F172A" }}
    >
      <span className="text-slate-400 text-xs">{label}</span>
      <span className="text-2xl font-bold" style={{ color }}>
        {value}
      </span>
    </div>
  );
}

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [resetting, setResetting] = useState(false);
  const { data, events } = useParking();

  const occupied = data.total - data.available;
  const entries = events.filter((e) => e.type === "entry").length;
  const exits = events.filter((e) => e.type === "exit").length;

  function handleLogin() {
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      setError(false);
    } else {
      setError(true);
      setPassword("");
    }
  }

  function handleReset() {
    setResetting(true);
    setTimeout(() => setResetting(false), 2000);
  }

  // Login screen
  if (!authed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 gap-6">
        <div className="text-center">
          <div className="text-4xl mb-3">🔧</div>
          <h1 className="text-white text-2xl font-bold">Admin Panel</h1>
          <p className="text-slate-400 text-sm mt-1">Team access only</p>
        </div>

        <div className="w-full max-w-xs flex flex-col gap-3">
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(false);
            }}
            onKeyDown={(e) => e.key === "Enter" && handleLogin()}
            className="w-full px-4 py-3 rounded-2xl text-white text-sm outline-none"
            style={{
              background: "#1E293B",
              border: error ? "1px solid #EF4444" : "1px solid #334155",
            }}
          />

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-xs text-center"
              style={{ color: "#EF4444" }}
            >
              Incorrect password
            </motion.p>
          )}

          <button
            onClick={handleLogin}
            className="w-full py-3 rounded-2xl text-white text-sm font-semibold transition-all"
            style={{ background: "#3B82F6" }}
          >
            Login
          </button>
        </div>

        <p className="text-slate-600 text-xs">hint: sdsu576</p>
      </div>
    );
  }

  // Admin dashboard
  return (
    <div className="min-h-screen p-6 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between pt-4">
        <div>
          <p className="text-slate-400 text-sm">Team access</p>
          <h1 className="text-white text-2xl font-bold">Admin Panel</h1>
        </div>
        <button
          onClick={() => setAuthed(false)}
          className="text-xs text-slate-500 px-3 py-1.5 rounded-xl"
          style={{ background: "#1E293B" }}
        >
          Logout
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Available" value={data.available} color="#22C55E" />
        <StatCard label="Occupied" value={occupied} color="#EF4444" />
        <StatCard label="Entries today" value={entries} color="#3B82F6" />
        <StatCard label="Exits today" value={exits} color="#F59E0B" />
      </div>

      {/* System status */}
      <div
        className="rounded-2xl p-4 flex flex-col gap-3"
        style={{ background: "#1E293B" }}
      >
        <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest">
          System Status
        </p>
        {[
          { label: "Sensor A — Entry", status: "Online" },
          { label: "Sensor B — Exit", status: "Online" },
          { label: "Raspberry Pi", status: "Online" },
          { label: "API Server", status: "Online" },
        ].map((item, i) => (
          <div key={i} className="flex items-center justify-between">
            <span className="text-white text-sm">{item.label}</span>
            <div className="flex items-center gap-1.5">
              <motion.div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#22C55E" }}
                animate={{ opacity: [1, 0.4, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              />
              <span className="text-xs" style={{ color: "#22C55E" }}>
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Reset button */}
      <button
        onClick={handleReset}
        className="w-full py-3 rounded-2xl text-sm font-semibold transition-all"
        style={{
          background: resetting ? "#1E293B" : "#EF444422",
          color: resetting ? "#94A3B8" : "#EF4444",
          border: "1px solid",
          borderColor: resetting ? "#334155" : "#EF444444",
        }}
      >
        {resetting ? "Resetting count..." : "Reset Count to Zero"}
      </button>

      {/* Event log */}
      <div
        className="rounded-2xl p-4 flex flex-col gap-3"
        style={{ background: "#1E293B" }}
      >
        <p className="text-slate-400 text-xs font-semibold uppercase tracking-widest">
          Event Log
        </p>
        <div className="flex flex-col gap-2">
          <AnimatePresence>
            {events.map((event, i) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between py-2 border-b"
                style={{ borderColor: "#0F172A" }}
              >
                <div className="flex items-center gap-3">
                  <EventBadge type={event.type} />
                  <span className="text-slate-400 text-xs">
                    Lot {event.lot}
                  </span>
                </div>
                <span className="text-slate-500 text-xs">{event.time}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
