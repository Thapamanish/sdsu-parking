# SDSU Smart Parking Dashboard

**Status** · Archived.

A React parking prototype that shows occupancy, lane sensor indicators, and a history view. The dashboard uses simulated data, including the display labeled “Live.”

![Original SDSU parking dashboard showing simulated lot occupancy and entry and exit lane sensors](docs/parking-dashboard.jpg)

[Open the hosted demo](https://sdsu-parking.vercel.app/) · [Explore the archived FastAPI companion](https://github.com/Thapamanish/sdsu-parking-server)

The frontend production build passed on Node.js 26, and the screenshot shows the local app.

## Run the frontend

```sh
cd client
npm ci
npm run dev
```

Open the local address printed by Vite. Change the selected lot to explore the simulated dashboard. The [parking hook](client/src/hooks/useParking.js) reads sample data and runs the simulation in the browser. The API and sensor simulator can be run separately in the companion repository.
