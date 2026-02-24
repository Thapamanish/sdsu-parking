import { useState, useEffect } from "react";
import { mockParkingData, mockHistory, mockEvents } from "../utils/mockData";

const lotConfigs = {
  P14: { total: 200, available: 47 },
  P2: { total: 150, available: 120 },
  P7: { total: 100, available: 10 },
  P3: { total: 300, available: 200 },
};

export function useParking() {
  const [data, setData] = useState(mockParkingData);
  const [history, setHistory] = useState(mockHistory);
  const [events, setEvents] = useState(mockEvents);
  const [loading, setLoading] = useState(true);
  const [online, setOnline] = useState(true);

  // read settings from localStorage
  const selectedLot = JSON.parse(localStorage.getItem("lot") || '"P14"');
  const autoRefresh = JSON.parse(localStorage.getItem("autorefresh") || "true");

  // when lot changes, update data
  useEffect(() => {
    const config = lotConfigs[selectedLot];
    setData((prev) => ({
      ...prev,
      lotName: `Lot ${selectedLot}`,
      total: config.total,
      available: config.available,
      lastUpdated: new Date().toISOString(),
    }));
  }, [selectedLot]);

  // initial loading
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // live updates — only if autoRefresh is on
  useEffect(() => {
    if (loading) return;
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      setData((prev) => {
        const change = Math.random() > 0.5 ? -1 : 1;
        const newAvailable = Math.min(
          prev.total,
          Math.max(0, prev.available + change)
        );
        return {
          ...prev,
          available: newAvailable,
          lastUpdated: new Date().toISOString(),
        };
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [loading, autoRefresh]);

  return { data, history, events, loading, online };
}
