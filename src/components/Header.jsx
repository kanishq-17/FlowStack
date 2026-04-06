import { NavLink, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { useCashy, CASHY_TOURS } from "../context/CashyContext";
import { RiSunLine, RiMoonLine, RiRobot2Line } from "react-icons/ri";

const navLinks = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/transactions", label: "Transactions" },
  { to: "/goals", label: "Goals" },
  { to: "/analytics", label: "Analytics" },
  { to: "/settings", label: "Settings" },
];

const pageMap = {
  "/dashboard": "dashboard",
  "/transactions": "transactions",
  "/goals": "goals",
  "/analytics": "analytics",
};

export default function Header() {
  const { theme, toggleTheme, mode, toggleMode } = useApp();
  const { resetTour, activeTour, completed } = useCashy();
  const location = useLocation();

  const currentPage = pageMap[location.pathname];
  const hasTour = currentPage && CASHY_TOURS[currentPage];
  const tourDone = completed[currentPage];

  function handleCashy() {
    if (currentPage && hasTour) resetTour(currentPage);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-light-border dark:border-dark-border bg-light-surface/80 dark:bg-dark-surface/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo to-cyan flex items-center justify-center">
            <span className="text-white text-xs font-heading font-bold">F</span>
          </div>
          <span className="font-heading font-bold text-gray-900 dark:text-white text-lg">FlowStack</span>
        </div>

        {/* Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `px-3 py-1.5 rounded-lg text-sm font-body font-medium transition-colors ${
                  isActive
                    ? "bg-indigo/10 text-indigo dark:text-indigo-400"
                    : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Mode toggle */}
          <button
            onClick={toggleMode}
            className={`px-3 py-1.5 rounded-lg text-xs font-body font-semibold transition-all border ${
              mode === "myDashboard"
                ? "bg-indigo text-white border-indigo"
                : "bg-transparent text-gray-500 dark:text-gray-400 border-light-border dark:border-dark-border hover:border-indigo hover:text-indigo"
            }`}
          >
            {mode === "demo" ? "Demo Mode" : "My Dashboard"}
          </button>

          {/* Cashy button — only on pages with a tour */}
          {hasTour && (
            <button
              onClick={handleCashy}
              title={tourDone ? "Restart Cashy tour" : "Start Cashy tour"}
              className={`relative w-8 h-8 rounded-lg border flex items-center justify-center transition-all ${
                activeTour
                  ? "bg-indigo border-indigo text-white"
                  : tourDone
                  ? "border-light-border dark:border-dark-border text-gray-400 hover:border-indigo hover:text-indigo"
                  : "border-indigo/50 text-indigo-400 hover:bg-indigo/10 animate-pulse"
              }`}
            >
              <RiRobot2Line className="text-base" />
              {/* Dot indicator if tour not done */}
              {!tourDone && !activeTour && (
                <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-cyan" />
              )}
            </button>
          )}

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className="w-8 h-8 rounded-lg border border-light-border dark:border-dark-border flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            {theme === "dark" ? <RiSunLine className="text-base" /> : <RiMoonLine className="text-base" />}
          </button>
        </div>
      </div>
    </header>
  );
}
