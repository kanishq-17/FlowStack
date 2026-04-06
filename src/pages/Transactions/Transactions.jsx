import { useState } from "react";
import { useTransactions } from "../../hooks/useTransactions";
import { useBudget } from "../../hooks/useBudget";
import { formatINR } from "../../utils/calculations";
import TxCard from "./components/TxCard";
import TxFilters from "./components/TxFilters";
import TxForm from "./components/TxForm";
import SpendingPatterns from "./components/SpendingPatterns";
import { RiAddLine, RiReceiptLine } from "react-icons/ri";

const PAGE_SIZE = 15;

export default function Transactions() {
  const { transactions, canEdit, addTransaction, updateTransaction, deleteTransaction } = useTransactions();
  const { tiers, totalExpenses, tier3UsedPercent } = useBudget();

  const [filters, setFilters] = useState({ type: "all", tag: "All" });
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editTx, setEditTx] = useState(null);

  function handleFilterChange(key, value) {
    setFilters(prev => ({ ...prev, [key]: value }));
    setPage(1);
  }

  const filtered = transactions
    .filter(t => filters.type === "all" || t.type === filters.type)
    .filter(t => filters.tag === "All" || t.tag === filters.tag)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleSave(formData) {
    if (editTx) updateTransaction(editTx.id, formData);
    else addTransaction(formData);
    setShowForm(false);
    setEditTx(null);
  }

  function handleDelete(id) {
    if (window.confirm("Delete this transaction?")) deleteTransaction(id);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-sm font-body text-gray-500 dark:text-gray-400 mt-0.5">{filtered.length} records</p>
        </div>
        {canEdit && (
          <button
            data-cashy="tx-add-btn"
            onClick={() => { setEditTx(null); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-body font-semibold bg-gradient-to-r from-indigo to-cyan text-white hover:scale-[1.02] transition-all shadow-lg shadow-indigo/20"
          >
            <RiAddLine className="text-base" /> Add Transaction
          </button>
        )}
      </div>

      {/* Budget bar */}
      <div data-cashy="tx-budget-bar" className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-body font-medium text-gray-600 dark:text-gray-400">Expense Budget Used</span>
          <span className={`text-xs font-mono font-semibold ${tier3UsedPercent > 90 ? "text-danger" : "text-warning"}`}>
            {formatINR(totalExpenses)} / {formatINR(tiers.tier3)} ({tier3UsedPercent}%)
          </span>
        </div>
        <div className="h-2 bg-light-border dark:bg-dark-border rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${tier3UsedPercent > 90 ? "bg-danger" : "bg-warning"}`}
            style={{ width: `${Math.min(100, tier3UsedPercent)}%` }}
          />
        </div>
      </div>

      {/* Filters */}
      <div data-cashy="tx-filters">
        <TxFilters filters={filters} onChange={handleFilterChange} />
      </div>

      {/* Transaction list */}
      <div data-cashy="tx-list" className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-4">
        {transactions.length === 0 ? (
          <div className="text-center py-16">
            <RiReceiptLine className="text-4xl text-gray-300 dark:text-gray-700 mx-auto mb-3" />
            <h3 className="font-heading font-semibold text-gray-600 dark:text-gray-400 mb-1">No transactions yet</h3>
            <p className="text-sm font-body text-gray-500">
              {canEdit ? 'Tap "Add Transaction" to log your first one.' : "Switch to My Dashboard to add transactions."}
            </p>
          </div>
        ) : paginated.length > 0 ? (
          paginated.map(tx => (
            <TxCard key={tx.id} tx={tx} canEdit={canEdit}
              onEdit={tx => { setEditTx(tx); setShowForm(true); }}
              onDelete={handleDelete}
            />
          ))
        ) : (
          <div className="text-center py-12 text-gray-500 font-body text-sm">No transactions match this filter</div>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
            className="px-3 py-1.5 rounded-lg text-xs font-body border border-light-border dark:border-dark-border text-gray-500 dark:text-gray-400 disabled:opacity-30 hover:border-indigo/50 transition-all">
            ← Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
            <button key={p} onClick={() => setPage(p)}
              className={`w-8 h-8 rounded-lg text-xs font-mono transition-all ${p === page ? "bg-indigo text-white" : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"}`}>
              {p}
            </button>
          ))}
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
            className="px-3 py-1.5 rounded-lg text-xs font-body border border-light-border dark:border-dark-border text-gray-500 dark:text-gray-400 disabled:opacity-30 hover:border-indigo/50 transition-all">
            Next →
          </button>
        </div>
      )}

      {/* Spending patterns — only if transactions exist */}
      {transactions.length > 0 && (
        <div>
          <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base mb-1">Spending Patterns</h2>
          <SpendingPatterns />
        </div>
      )}

      {showForm && (
        <TxForm initial={editTx} onSave={handleSave} onCancel={() => { setShowForm(false); setEditTx(null); }} />
      )}
    </div>
  );
}
