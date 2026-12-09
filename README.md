# SDSU Smart Parking Dashboard

> **Retired.** This smart-parking frontend is preserved as a prototype. The linked demo displays simulated occupancy. The companion backend remains available as a separate repository.

A React dashboard prototype for viewing parking availability, occupancy history, and admin screens. The hosted frontend simulates occupancy updates and shows sample events.

[Open the dashboard demo](https://sdsu-parking.vercel.app/) · [Companion FastAPI server](https://github.com/Thapamanish/sdsu-parking-server)

## Run the frontend

```sh
cd client
npm ci
npm run dev
```

Open the local address printed by Vite. Change the selected lot to explore the simulated dashboard. The [parking hook](client/src/hooks/useParking.js) reads sample data and runs the simulation in the browser. The API and sensor simulator can be run separately in the companion repository.
