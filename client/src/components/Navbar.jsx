import { NavLink } from "react-router-dom";

const tabs = [
  { to: "/", icon: "🅿️", label: "Live" },
  { to: "/history", icon: "📊", label: "History" },
  { to: "/settings", icon: "⚙️", label: "Settings" },
];

export default function Navbar() {
  return (
    <nav
      className="fixed bottom-0 left-0 right-0 border-t flex justify-around items-center px-2 py-3 max-w-md mx-auto"
      style={{
        background: "#1E293B",
        borderColor: "#334155",
      }}
    >
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 px-4 py-1 rounded-xl transition-all duration-200 ${
              isActive ? "opacity-100" : "opacity-40"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span className="text-xl">{tab.icon}</span>
              <span
                className="text-xs font-medium"
                style={{ color: isActive ? "#3B82F6" : "#94A3B8" }}
              >
                {tab.label}
              </span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
}
