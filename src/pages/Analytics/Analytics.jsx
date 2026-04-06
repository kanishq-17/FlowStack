import { useApp } from "../../context/AppContext";
import { useBudget } from "../../hooks/useBudget";
import { useTransactions } from "../../hooks/useTransactions";
import { formatINR } from "../../utils/calculations";
import IncomeVsExpense from "./components/IncomeVsExpense";
import SpendingTrend from "./components/SpendingTrend";
import CategoryTrend from "./components/CategoryTrend";
import { RiBarChartLine } from "react-icons/ri";

export default function Analytics() {
  const { tiers, totalExpenses, totalIncome, burnRate } = useBudget();
  const { transactions } = useTransactions();

  const savingsRate = totalIncome > 0
    ? Math.round(((totalIncome - totalExpenses) / totalIncome) * 100) : 0;

  const stats = [
    { label: "Savings Rate", value: `${savingsRate}%`, color: savingsRate >= 20 ? "text-success" : "text-danger", sub: "of income" },
    { label: "Avg Daily Spend", value: formatINR(burnRate.dailyBurn), color: "text-warning", sub: "per day" },
    { label: "Projected Monthly", value: formatINR(burnRate.projectedMonthly), color: burnRate.projectedMonthly > tiers.tier3 ? "text-danger" : "text-indigo-400", sub: "full month est." },
    { label: "Days Remaining", value: burnRate.daysLeft, color: "text-cyan-400", sub: "this month" },
  ];

  if (transactions.length === 0) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="font-heading font-bold text-2xl text-gray-900 dark:text-white">Analytics</h1>
          <p className="text-sm font-body text-gray-500 dark:text-gray-400 mt-0.5">Spending patterns and trends</p>
        </div>
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <RiBarChartLine className="text-5xl text-gray-300 dark:text-gray-700 mb-4" />
          <h3 className="font-heading font-semibold text-gray-700 dark:text-gray-300 text-lg mb-2">No data yet</h3>
          <p className="text-sm font-body text-gray-500 max-w-xs">Add some transactions first and your analytics will appear here.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading font-bold text-2xl text-gray-900 dark:text-white">Analytics</h1>
        <p className="text-sm font-body text-gray-500 dark:text-gray-400 mt-0.5">Spending patterns and trends</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map(stat => (
          <div key={stat.label} className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-4">
            <p className="text-xs font-body text-gray-500 mb-1">{stat.label}</p>
            <p className={`font-mono font-bold text-xl ${stat.color}`}>{stat.value}</p>
            <p className="text-[10px] font-body text-gray-400 mt-0.5">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div data-cashy="chart-income-expense"><IncomeVsExpense /></div>
      <div data-cashy="chart-trend"><SpendingTrend /></div>
      <div data-cashy="chart-category"><CategoryTrend /></div>

      <div className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
        <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base mb-4">Weekly Comparison</h2>
        <div className="grid grid-cols-3 gap-3">
          {[
            { week: "Week 1 (1–7)", amount: 22549, prev: 19200 },
            { week: "Week 2 (8–14)", amount: 13699, prev: 16800 },
            { week: "Week 3 (15–21)", amount: 11250, prev: 14500 },
          ].map(w => {
            const diff = w.amount - w.prev;
            const pct = Math.abs(Math.round((diff / w.prev) * 100));
            const up = diff > 0;
            return (
              <div key={w.week} className="bg-light-base dark:bg-dark-elevated rounded-xl p-4">
                <p className="text-[10px] font-body text-gray-500 mb-2">{w.week}</p>
                <p className="font-mono font-bold text-gray-900 dark:text-white text-lg">{formatINR(w.amount)}</p>
                <p className={`text-xs font-mono mt-1 ${up ? "text-danger" : "text-success"}`}>
                  {up ? "▲" : "▼"} {pct}% vs last month
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
