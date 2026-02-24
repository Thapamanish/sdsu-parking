import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { useParking } from "../hooks/useParking";

function getBarColor(available, total) {
  const pct = available / total;
  if (pct > 0.4) return "#22C55E";
  if (pct > 0.15) return "#F59E0B";
  return "#EF4444";
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-xl px-3 py-2 text-sm"
        style={{ background: "#0F172A", border: "1px solid #334155" }}
      >
        <p className="text-slate-400">{label}</p>
        <p className="text-white font-semibold">{payload[0].value} available</p>
      </div>
    );
  }
  return null;
};

export default function History() {
  const { history, data } = useParking();

  const peakHour = history.reduce(
    (min, h) => (h.available < min.available ? h : min),
    history[0]
  );

  const quietHour = history.reduce(
    (max, h) => (h.available > max.available ? h : max),
    history[0]
  );

  return (
    <div className="min-h-screen p-6 flex flex-col gap-6">
      {/* Header */}
      <div className="pt-4">
        <p className="text-slate-400 text-sm">Today's pattern</p>
        <h1 className="text-white text-2xl font-bold">History</h1>
      </div>

      {/* Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl p-6"
        style={{ background: "#1E293B" }}
      >
        <p className="text-slate-400 text-xs mb-4">Available spots by hour</p>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={history} barSize={18}>
            <XAxis
              dataKey="time"
              tick={{ fill: "#475569", fontSize: 10 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis hide />
            <Tooltip content={<CustomTooltip />} cursor={false} />
            <Bar dataKey="available" radius={[6, 6, 0, 0]}>
              {history.map((entry, i) => (
                <Cell key={i} fill={getBarColor(entry.available, data.total)} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Insight cards */}
      <div className="grid grid-cols-2 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="rounded-2xl p-4 flex flex-col gap-1"
          style={{ background: "#1E293B" }}
        >
          <span className="text-xs text-slate-400">Busiest hour</span>
          <span className="text-2xl font-bold" style={{ color: "#EF4444" }}>
            {peakHour.time}
          </span>
          <span className="text-xs text-slate-500">
            only {peakHour.available} spots left
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="rounded-2xl p-4 flex flex-col gap-1"
          style={{ background: "#1E293B" }}
        >
          <span className="text-xs text-slate-400">Quietest hour</span>
          <span className="text-2xl font-bold" style={{ color: "#22C55E" }}>
            {quietHour.time}
          </span>
          <span className="text-xs text-slate-500">
            {quietHour.available} spots available
          </span>
        </motion.div>
      </div>

      {/* Tip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="rounded-2xl p-4 flex gap-3 items-start"
        style={{ background: "#1E293B", border: "1px solid #334155" }}
      >
        <span className="text-xl">💡</span>
        <div>
          <p className="text-white text-sm font-medium">Best time to park</p>
          <p className="text-slate-400 text-xs mt-1">
            Based on today's data, {quietHour.time} has the most availability.
            Avoid arriving around {peakHour.time} when the lot is most crowded.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
