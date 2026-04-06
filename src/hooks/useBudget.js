import { useApp } from "../context/AppContext";
import {
  getTierBudget, getTotalIncome, getTotalExpenses,
  getRemaining, getBurnRate, getCategoryBreakdown,
} from "../utils/calculations";

const DEFAULT_USER = {
  monthlyIncome: 0, monthlySavingsTarget: 0, emergencyFundTarget: 0,
};

export function useBudget() {
  const { user, transactions } = useApp();
  const u = user || DEFAULT_USER;

  const tiers = getTierBudget(u);
  const totalIncome = getTotalIncome(transactions);
  const totalExpenses = getTotalExpenses(transactions);
  const remaining = getRemaining(u, transactions);
  const burnRate = getBurnRate(transactions);
  const categoryBreakdown = getCategoryBreakdown(transactions);
  const tier3UsedPercent = tiers.tier3 > 0
    ? Math.min(100, Math.round((totalExpenses / tiers.tier3) * 100))
    : 0;

  return { tiers, totalIncome, totalExpenses, remaining, burnRate, categoryBreakdown, tier3UsedPercent };
}
