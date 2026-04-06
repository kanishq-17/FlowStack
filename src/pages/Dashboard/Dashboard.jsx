import { useApp } from "../../context/AppContext";
import { useTransactions } from "../../hooks/useTransactions";
import SummaryCards from "./components/SummaryCards";
import BudgetStatus from "./components/BudgetStatus";
import GoalCard from "./components/GoalCard";
import RecentTx from "./components/RecentTx";
import MiniChart from "./components/MiniChart";
import Insights from "./components/Insights";
import { RiAddLine } from "react-icons/ri";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user, mode } = useApp();
  const { transactions } = useTransactions();
  const navigate = useNavigate();
  const name = user?.name?.split(" ")[0] || "there";

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-gray-900 dark:text-white">
            Hey, {name} 👋
          </h1>
          <p className="text-sm font-body text-gray-500 dark:text-gray-400 mt-0.5">
            {mode === "demo" ? "Demo Mode — read only" : "My Dashboard — full control"}
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-light-card dark:bg-dark-card border border-light-border dark:border-dark-border">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
          <span className="text-xs font-body text-gray-600 dark:text-gray-400">
            {new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
          </span>
        </div>
      </div>

      <SummaryCards />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><BudgetStatus /></div>
        <GoalCard />
      </div>

      {/* Recent Tx — empty state if no transactions */}
      {transactions.length === 0 ? (
        <div className="bg-light-card dark:bg-dark-card rounded-xl border border-dashed border-light-border dark:border-dark-border p-10 text-center">
          <p className="text-3xl mb-3">💸</p>
          <h3 className="font-heading font-semibold text-gray-700 dark:text-gray-300 mb-1">No transactions yet</h3>
          <p className="text-sm font-body text-gray-500 mb-4">Head to Transactions to log your first one.</p>
          <button
            onClick={() => navigate("/transactions")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-body font-semibold bg-gradient-to-r from-indigo to-cyan text-white hover:scale-[1.02] transition-all"
          >
            <RiAddLine /> Add Transaction
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2"><RecentTx /></div>
          <MiniChart />
        </div>
      )}

      {transactions.length > 0 && <Insights />}
    </div>
  );
}
