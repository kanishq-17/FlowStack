import { useApp } from "../context/AppContext";

export function useTransactions() {
  const { transactions, setTransactions, mode } = useApp();
  const canEdit = mode === "myDashboard";

  function addTransaction(tx) {
    if (!canEdit) return;
    setTransactions(prev => [{ ...tx, id: `t${Date.now()}` }, ...prev]);
  }
  function updateTransaction(id, updated) {
    if (!canEdit) return;
    setTransactions(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));
  }
  function deleteTransaction(id) {
    if (!canEdit) return;
    setTransactions(prev => prev.filter(t => t.id !== id));
  }

  const recent5 = [...transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return { transactions, recent5, canEdit, addTransaction, updateTransaction, deleteTransaction };
}
