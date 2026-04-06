import { useTransactions } from "../../../hooks/useTransactions";
import { formatINR, formatDate } from "../../../utils/calculations";
import { useNavigate } from "react-router-dom";

const tagColors = {
  Housing: "bg-blue-500/10 text-blue-400",
  Food: "bg-orange-500/10 text-orange-400",
  Transport: "bg-yellow-500/10 text-yellow-400",
  Shopping: "bg-pink-500/10 text-pink-400",
  Subscriptions: "bg-purple-500/10 text-purple-400",
  Health: "bg-green-500/10 text-green-400",
  Entertainment: "bg-red-500/10 text-red-400",
  Utilities: "bg-gray-500/10 text-gray-400",
};

export default function RecentTx() {
  const { recent5 } = useTransactions();
  const navigate = useNavigate();

  return (
    <div data-cashy="recent-tx" className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base">
          Recent Transactions
        </h2>
        <button
          onClick={() => navigate("/transactions")}
          className="text-xs font-body text-indigo-400 hover:text-indigo transition-colors"
        >
          View all →
        </button>
      </div>

      <div className="space-y-2">
        {recent5.map((tx) => (
          <div
            key={tx.id}
            className="flex items-center justify-between py-2.5 border-b border-light-border dark:border-dark-border last:border-0"
          >
            <div className="flex items-center gap-3">
              {/* Type indicator */}
              <div
                className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${
                  tx.type === "income"
                    ? "bg-success/10 text-success"
                    : "bg-danger/10 text-danger"
                }`}
              >
                {tx.type === "income" ? "↓" : "↑"}
              </div>

              <div>
                <p className="text-sm font-body font-medium text-gray-800 dark:text-gray-200">
                  {tx.item || tx.note || "Income"}
                </p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-body text-gray-500">{formatDate(tx.date)}</span>
                  {tx.tag && (
                    <span
                      className={`text-[10px] font-body px-1.5 py-0.5 rounded-full ${
                        tagColors[tx.tag] || "bg-gray-500/10 text-gray-400"
                      }`}
                    >
                      {tx.tag}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <span
              className={`font-mono font-semibold text-sm ${
                tx.type === "income" ? "text-success" : "text-gray-900 dark:text-gray-100"
              }`}
            >
              {tx.type === "income" ? "+" : "-"}
              {formatINR(tx.amount)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
