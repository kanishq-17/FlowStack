import { useApp } from "../context/AppContext";

export function useGoals() {
  const { goals, setGoals, user, mode } = useApp();
  const canEdit = mode === "myDashboard";

  function addGoal(goal) {
    if (!canEdit) return;
    setGoals(prev => [...prev, { ...goal, id: `g${Date.now()}`, savedSoFar: 0 }]);
  }
  function updateGoal(id, updated) {
    if (!canEdit) return;
    setGoals(prev => prev.map(g => g.id === id ? { ...g, ...updated } : g));
  }
  function deleteGoal(id) {
    if (!canEdit) return;
    setGoals(prev => prev.filter(g => g.id !== id));
  }

  // Smart deadline suggestion: cost / monthly savings * 1.3 buffer
  function suggestDeadline(cost) {
    const monthlySavings = user?.monthlySavingsTarget || 10000;
    if (!cost || cost <= 0) return "";
    const monthsNeeded = Math.ceil((cost / monthlySavings) * 1.3);
    const clamped = Math.max(monthsNeeded, 1);
    const date = new Date();
    date.setMonth(date.getMonth() + clamped);
    return date.toISOString().slice(0, 10);
  }

  // Min allowed deadline: cost / monthlySavings months from today (no buffer)
  function minDeadline(cost) {
    const monthlySavings = user?.monthlySavingsTarget || 10000;
    if (!cost || cost <= 0) return new Date().toISOString().slice(0, 10);
    const monthsNeeded = Math.ceil(cost / monthlySavings);
    const date = new Date();
    date.setMonth(date.getMonth() + monthsNeeded);
    return date.toISOString().slice(0, 10);
  }

  const sortedGoals = [...goals].sort((a, b) => {
    const pOrder = { 1: 0, 2: 1, 3: 2 };
    return (pOrder[a.priority] ?? 1) - (pOrder[b.priority] ?? 1);
  });

  return { goals: sortedGoals, canEdit, addGoal, updateGoal, deleteGoal, suggestDeadline, minDeadline };
}
