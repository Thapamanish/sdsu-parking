export const mockParkingData = {
  lotName: "Lot P14",
  total: 200,
  available: 47,
  status: "open",
  lastUpdated: new Date().toISOString(),
};

export const mockHistory = [
  { time: "6am", available: 180 },
  { time: "7am", available: 150 },
  { time: "8am", available: 90 },
  { time: "9am", available: 40 },
  { time: "10am", available: 20 },
  { time: "11am", available: 15 },
  { time: "12pm", available: 30 },
  { time: "1pm", available: 25 },
  { time: "2pm", available: 35 },
  { time: "3pm", available: 60 },
  { time: "4pm", available: 80 },
  { time: "5pm", available: 120 },
  { time: "6pm", available: 160 },
];

export const mockEvents = [
  { id: 1, type: "entry", time: "10:42 AM", lot: "P14" },
  { id: 2, type: "exit", time: "10:45 AM", lot: "P14" },
  { id: 3, type: "entry", time: "10:48 AM", lot: "P14" },
  { id: 4, type: "entry", time: "10:51 AM", lot: "P14" },
  { id: 5, type: "exit", time: "10:55 AM", lot: "P14" },
  { id: 6, type: "entry", time: "11:02 AM", lot: "P14" },
  { id: 7, type: "exit", time: "11:10 AM", lot: "P14" },
];
