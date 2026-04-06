import { formatINR, formatDate } from "../../../utils/calculations";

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

export default function TxCard({ tx, canEdit, onEdit, onDelete }) {
  return (
    <div className="flex items-center justify-between py-3 border-b border-light-border dark:border-dark-border last:border-0 group">
      <div className="flex items-center gap-3">
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center text-sm font-mono font-bold ${
          tx.type === "income" ? "bg-success/10 text-success" : "bg-danger/10 text-danger"
        }`}>
          {tx.type === "income" ? "↓" : "↑"}
        </div>
        <div>
          <p className="text-sm font-body font-medium text-gray-800 dark:text-gray-200">
            {tx.item || tx.note || "Income"}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-xs font-body text-gray-500">{formatDate(tx.date)}</span>
            {tx.tag && (
              <span className={`text-[10px] font-body px-1.5 py-0.5 rounded-full ${tagColors[tx.tag] || "bg-gray-500/10 text-gray-400"}`}>
                {tx.tag}
              </span>
            )}
            {tx.paymentMethod && (
              <span className="text-[10px] font-body text-gray-400">{tx.paymentMethod}</span>
            )}
          </div>
          {tx.note && tx.item && (
            <p className="text-xs font-body text-gray-400 mt-0.5 italic">{tx.note}</p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className={`font-mono font-semibold text-sm ${tx.type === "income" ? "text-success" : "text-gray-900 dark:text-gray-100"}`}>
          {tx.type === "income" ? "+" : "-"}{formatINR(tx.amount)}
        </span>

        {canEdit && (
          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => onEdit(tx)} className="w-7 h-7 rounded-lg text-xs text-gray-400 hover:text-indigo-400 hover:bg-indigo/10 transition-all">
              ✏️
            </button>
            <button onClick={() => onDelete(tx.id)} className="w-7 h-7 rounded-lg text-xs text-gray-400 hover:text-danger hover:bg-danger/10 transition-all">
              🗑️
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
