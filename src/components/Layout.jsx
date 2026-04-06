import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./Header";
import CashyOverlay from "./CashyOverlay";
import { useCashy, CASHY_TOURS } from "../context/CashyContext";
import { useApp } from "../context/AppContext";

const pageMap = {
  "/dashboard": "dashboard",
  "/transactions": "transactions",
  "/goals": "goals",
  "/analytics": "analytics",
};

export default function Layout() {
  const location = useLocation();
  const { completed, startTour, activeTour } = useCashy();
  const { isOnboarded } = useApp();

  const page = pageMap[location.pathname];

  // Auto-start tour for new users on first visit to each page
  useEffect(() => {
    if (!page || !isOnboarded) return;
    if (!completed[page] && !activeTour) {
      const timer = setTimeout(() => startTour(page), 800);
      return () => clearTimeout(timer);
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-light-base dark:bg-dark-base">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Outlet />
      </main>
      <CashyOverlay />
    </div>
  );
}
