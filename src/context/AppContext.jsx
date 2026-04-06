import { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext(null);

const STORAGE_KEYS = {
  user: "flowstack_user",
  transactions: "flowstack_transactions",
  goals: "flowstack_goals",
  theme: "flowstack_theme",
  mode: "flowstack_mode",
  onboarded: "flowstack_onboarded",
};

function load(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(() => load(STORAGE_KEYS.theme, "dark"));
  const [mode, setMode] = useState(() => load(STORAGE_KEYS.mode, "demo"));
  const [user, setUserState] = useState(() => load(STORAGE_KEYS.user, null));
  const [transactions, setTxState] = useState(() => load(STORAGE_KEYS.transactions, []));
  const [goals, setGoalsState] = useState(() => load(STORAGE_KEYS.goals, []));
  const [isOnboarded, setIsOnboarded] = useState(() => load(STORAGE_KEYS.onboarded, false));

  // Persist everything
  useEffect(() => { save(STORAGE_KEYS.theme, theme); }, [theme]);
  useEffect(() => { save(STORAGE_KEYS.mode, mode); }, [mode]);
  useEffect(() => { save(STORAGE_KEYS.user, user); }, [user]);
  useEffect(() => { save(STORAGE_KEYS.transactions, transactions); }, [transactions]);
  useEffect(() => { save(STORAGE_KEYS.goals, goals); }, [goals]);
  useEffect(() => { save(STORAGE_KEYS.onboarded, isOnboarded); }, [isOnboarded]);

  // Apply theme class
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  function setUser(u) { setUserState(u); }
  function setTransactions(fn) { setTxState(fn); }
  function setGoals(fn) { setGoalsState(fn); }
  const toggleTheme = () => setTheme(p => p === "dark" ? "light" : "dark");
  const toggleMode = () => setMode(p => p === "demo" ? "myDashboard" : "demo");

  return (
    <AppContext.Provider value={{
      theme, toggleTheme,
      mode, toggleMode,
      user, setUser,
      transactions, setTransactions,
      goals, setGoals,
      isOnboarded, setIsOnboarded,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
