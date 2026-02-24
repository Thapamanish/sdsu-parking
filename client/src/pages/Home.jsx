import { motion, AnimatePresence } from "framer-motion";
import { useParking } from "../hooks/useParking";

function getStatusColor(available, total) {
  const pct = available / total;
  if (pct > 0.4)
    return { bg: "#22C55E", text: "Plenty of spots", ring: "#22C55E33" };
  if (pct > 0.15)
    return { bg: "#F59E0B", text: "Filling up fast", ring: "#F59E0B33" };
  return { bg: "#EF4444", text: "Almost full", ring: "#EF444433" };
}

export default function Home() {
  const { data, loading, online } = useParking();
  const status = getStatusColor(data.available, data.total);
  const occupied = data.total - data.available;
  const pct = Math.round((occupied / data.total) * 100);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ opacity: [0.3, 1, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-slate-400 text-sm"
        >
          Connecting to sensor...
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between pt-4">
        <div>
          <p className="text-slate-400 text-sm">Live availability</p>
          <h1 className="text-white text-2xl font-bold">{data.lotName}</h1>
        </div>
        {/* Online indicator */}
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full"
          style={{ background: "#1E293B" }}
        >
          <motion.div
            className="w-2 h-2 rounded-full"
            style={{ background: online ? "#22C55E" : "#EF4444" }}
            animate={{ opacity: online ? [1, 0.4, 1] : 1 }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
          <span className="text-xs text-slate-400">
            {online ? "Live" : "Offline"}
          </span>
        </div>
      </div>

      {/* Main count card */}
      <motion.div
        className="rounded-3xl p-8 flex flex-col items-center gap-4"
        style={{
          background: "#1E293B",
          boxShadow: `0 0 60px ${status.ring}`,
        }}
        layout
      >
        {/* Big number */}
        <AnimatePresence mode="wait">
          <motion.span
            key={data.available}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="font-bold leading-none"
            style={{ fontSize: "96px", color: status.bg }}
          >
            {data.available}
          </motion.span>
        </AnimatePresence>

        <p className="text-slate-400 text-sm">
          spots available out of {data.total}
        </p>

        {/* Status pill */}
        <div
          className="px-4 py-1.5 rounded-full text-sm font-semibold"
          style={{ background: status.ring, color: status.bg }}
        >
          {status.text}
        </div>
      </motion.div>

      {/* Progress bar */}
      <div className="flex flex-col gap-2">
        <div className="flex justify-between text-xs text-slate-400">
          <span>{occupied} occupied</span>
          <span>{pct}% full</span>
        </div>
        <div
          className="w-full h-3 rounded-full overflow-hidden"
          style={{ background: "#1E293B" }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: status.bg }}
            initial={{ width: 0 }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 gap-4">
        <div
          className="rounded-2xl p-4 flex flex-col gap-1"
          style={{ background: "#1E293B" }}
        >
          <span className="text-slate-400 text-xs">Entry lane</span>
          <span className="text-white font-semibold text-lg">Sensor A</span>
          <span className="text-xs" style={{ color: "#22C55E" }}>
            ● Online
          </span>
        </div>
        <div
          className="rounded-2xl p-4 flex flex-col gap-1"
          style={{ background: "#1E293B" }}
        >
          <span className="text-slate-400 text-xs">Exit lane</span>
          <span className="text-white font-semibold text-lg">Sensor B</span>
          <span className="text-xs" style={{ color: "#22C55E" }}>
            ● Online
          </span>
        </div>
      </div>

      {/* Last updated */}
      <p className="text-center text-slate-600 text-xs">
        Last updated {new Date(data.lastUpdated).toLocaleTimeString()}
      </p>
    </div>
  );
}
