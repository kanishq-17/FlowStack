import { createContext, useContext, useState, useEffect } from "react";

const CashyContext = createContext(null);

const STORAGE_KEY = "flowstack_cashy_completed";

// All tutorial pages and their steps
export const CASHY_TOURS = {
  dashboard: [
    {
      id: "d1",
      target: "summary-income",
      title: "Your Monthly Income",
      text: "This is your total income for the month. It stays the same every month unless you change it in Settings.",
    },
    {
      id: "d2",
      target: "summary-savings",
      title: "Savings — Locked In",
      text: "Every month, this amount is saved first — before you spend anything. Think of it as paying your future self. This is locked. Don't touch it.",
    },
    {
      id: "d3",
      target: "summary-spent",
      title: "Total Spent So Far",
      text: "This shows how much you have spent this month from your expense budget, and what percent of the budget is used.",
    },
    {
      id: "d4",
      target: "summary-remaining",
      title: "Remaining to Spend",
      text: "This is what you have left to spend this month. When it hits zero — stop spending.",
    },
    {
      id: "d5",
      target: "budget-status",
      title: "Your 3-Tier Budget",
      text: "Tier 1 is savings — untouchable, building toward your goal. Tier 2 is emergency fund — only use it when there is absolutely no other option. Tier 3 is your actual spending budget for the month.",
    },
    {
      id: "d6",
      target: "goal-card",
      title: "Your Priority Goal",
      text: "This is what you are saving toward. It shows the item, deadline, days left, and whether you are on track or falling behind.",
    },
    {
      id: "d7",
      target: "recent-tx",
      title: "Recent Transactions",
      text: "Your last 5 transactions show up here. Go to Transactions page to add new ones, filter by category, and see your full spending patterns.",
    },
    {
      id: "d8",
      target: "mini-chart",
      title: "Spending by Category",
      text: "This donut chart shows where your money is going — Housing, Food, Transport and more. Bigger slice means more spending.",
    },
    {
      id: "d9",
      target: "insights",
      title: "Insights and Alerts",
      text: "Cashy watches your spending and flags when something looks off — like your burn rate being too high or budget running low.",
    },
  ],
  transactions: [
    {
      id: "t1",
      target: "tx-add-btn",
      title: "Add Transactions",
      text: "Tap this button to add any expense or income. Fill in the amount, category, payment method and a note.",
    },
    {
      id: "t2",
      target: "tx-budget-bar",
      title: "Budget Progress Bar",
      text: "This bar shows how much of your expense budget you have used this month. Yellow is okay. Red means you are close to the limit.",
    },
    {
      id: "t3",
      target: "tx-filters",
      title: "Filters",
      text: "Filter transactions by type — income or expense — or by category like Food, Shopping, and Subscriptions.",
    },
    {
      id: "t4",
      target: "tx-list",
      title: "Your Transactions",
      text: "Each transaction shows the item, date, category, and payment method. In My Dashboard mode, hover over any row to edit or delete it.",
    },
    {
      id: "t5",
      target: "tx-patterns",
      title: "Spending Patterns",
      text: "This section breaks down where your money goes. Category bars show the split. Burn rate tells you how much you spend per day and projects your full month total.",
    },
    {
      id: "t6",
      target: "tx-danger",
      title: "Danger Signals",
      text: "If your projected spending is going to exceed your budget, or your daily burn is too high, Cashy will flag it here. Keep an eye on this.",
    },
  ],
  goals: [
    {
      id: "g1",
      target: "goals-summary",
      title: "Goals Overview",
      text: "This shows your total savings targets across all goals, how much you have saved so far, and your overall progress percentage.",
    },
    {
      id: "g2",
      target: "goals-add-btn",
      title: "Add a Goal",
      text: "Tap here to create a new goal. Give it a name, cost, and priority. Cashy will suggest the best deadline based on your monthly savings.",
    },
    {
      id: "g3",
      target: "goals-deadline",
      title: "Smart Deadlines",
      text: "Cashy calculates how many months you need based on your savings and the item cost. You can set your own deadline too — but it must be realistic. Cashy will stop you from setting one that is impossible to achieve.",
    },
    {
      id: "g4",
      target: "goals-card",
      title: "Goal Progress Cards",
      text: "Each card shows the goal item, cost, how much is saved, days left, and status. Green means on track. Yellow means getting close. Red means overdue or behind.",
    },
  ],
  analytics: [
    {
      id: "a1",
      target: "chart-income-expense",
      title: "Income vs Expenses",
      text: "This bar chart compares your income and expenses over the last few months. The gap between the two bars is your actual savings each month.",
    },
    {
      id: "a2",
      target: "chart-trend",
      title: "Cumulative Spending Trend",
      text: "This line tracks your total spending day by day through the month. The red dashed line is your budget limit. If the line crosses it — you have overspent.",
    },
    {
      id: "a3",
      target: "chart-category",
      title: "Category Trend",
      text: "This stacked bar shows how your spending splits across categories each month. Look for categories that keep growing — those are habits to watch.",
    },
  ],
};

export function CashyProvider({ children }) {
  const [completed, setCompleted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch { return {}; }
  });

  const [activeTour, setActiveTour] = useState(null); // { page, stepIndex }
  const [skipWarned, setSkipWarned] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(completed));
  }, [completed]);

  function startTour(page) {
    setSkipWarned(false);
    setActiveTour({ page, stepIndex: 0 });
  }

  function nextStep() {
    if (!activeTour) return;
    const steps = CASHY_TOURS[activeTour.page];
    setIsAnimating(true);
    setTimeout(() => {
      if (activeTour.stepIndex < steps.length - 1) {
        setActiveTour(prev => ({ ...prev, stepIndex: prev.stepIndex + 1 }));
      } else {
        setCompleted(prev => ({ ...prev, [activeTour.page]: true }));
        setActiveTour(null);
      }
      setIsAnimating(false);
    }, 300);
  }

  function trySkip() {
    if (!skipWarned) {
      setSkipWarned(true); // show warning, remove skip button
      return;
    }
  }

  function resetTour(page) {
    setCompleted(prev => {
      const copy = { ...prev };
      delete copy[page];
      return copy;
    });
    startTour(page);
  }

  const currentStep = activeTour
    ? CASHY_TOURS[activeTour.page]?.[activeTour.stepIndex]
    : null;

  const totalSteps = activeTour ? CASHY_TOURS[activeTour.page]?.length : 0;

  return (
    <CashyContext.Provider value={{
      activeTour, currentStep, totalSteps,
      completed, startTour, nextStep, trySkip,
      skipWarned, resetTour, isAnimating,
    }}>
      {children}
    </CashyContext.Provider>
  );
}

export function useCashy() {
  return useContext(CashyContext);
}
