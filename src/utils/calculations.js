// ─── Budget Calculations ────────────────────────────────────────────

/**
 * 3-Tier budget breakdown
 * Tier 1: Savings (fixed target)
 * Tier 2: Emergency fund (fixed target)
 * Tier 3: Remaining = income - savings - emergency
 */
export function getTierBudget(user) {
  const { monthlyIncome, monthlySavingsTarget, emergencyFundTarget } = user;
  const tier3 = monthlyIncome - monthlySavingsTarget - emergencyFundTarget;
  return {
    tier1: monthlySavingsTarget,
    tier2: emergencyFundTarget,
    tier3: Math.max(0, tier3),
    total: monthlyIncome,
  };
}

// ─── Transaction Helpers ────────────────────────────────────────────

/** Total income from transactions */
export function getTotalIncome(transactions) {
  return transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

/** Total expenses from transactions */
export function getTotalExpenses(transactions) {
  return transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

/** Remaining spendable after expenses */
export function getRemaining(user, transactions) {
  const { tier3 } = getTierBudget(user);
  const spent = getTotalExpenses(transactions);
  return tier3 - spent;
}

// ─── Burn Rate ──────────────────────────────────────────────────────

/**
 * Daily burn rate = total expenses / days elapsed this month
 * Returns: { dailyBurn, projectedMonthly, daysLeft, projectedOverspend }
 */
export function getBurnRate(transactions) {
  const today = new Date();
  const dayOfMonth = today.getDate();
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();

  const totalSpent = getTotalExpenses(transactions);
  const dailyBurn = dayOfMonth > 0 ? totalSpent / dayOfMonth : 0;
  const daysLeft = daysInMonth - dayOfMonth;
  const projectedMonthly = dailyBurn * daysInMonth;

  return {
    dailyBurn: Math.round(dailyBurn),
    projectedMonthly: Math.round(projectedMonthly),
    daysLeft,
    totalSpent,
  };
}

// ─── Savings % ──────────────────────────────────────────────────────

/** How much % of savings target has been achieved */
export function getSavingsPercent(user) {
  const income = user.monthlyIncome;
  const target = user.monthlySavingsTarget;
  if (income === 0) return 0;
  return Math.min(100, Math.round((target / income) * 100));
}

// ─── Goal ETA ───────────────────────────────────────────────────────

/**
 * Given a goal deadline and monthly savings leftover,
 * estimate if goal is achievable on time.
 * Returns: { monthsLeft, isAchievable, daysUntilDeadline }
 */
export function getGoalETA(user, goalCost) {
  const today = new Date();
  const deadline = new Date(user.goalDeadline);
  const msPerMonth = 1000 * 60 * 60 * 24 * 30.44;
  const monthsLeft = Math.max(0, (deadline - today) / msPerMonth);
  const daysUntilDeadline = Math.max(0, Math.round((deadline - today) / (1000 * 60 * 60 * 24)));

  // Monthly surplus = income - savings - emergency - avg expense
  const monthlySurplus = user.monthlySavingsTarget;
  const totalNeeded = goalCost || 0;
  const isAchievable = monthlySurplus * monthsLeft >= totalNeeded;

  return {
    monthsLeft: Math.round(monthsLeft * 10) / 10,
    daysUntilDeadline,
    isAchievable,
    monthlySurplus,
  };
}

// ─── Category Breakdown ─────────────────────────────────────────────

/** Group expenses by tag, return sorted array */
export function getCategoryBreakdown(transactions) {
  const expenses = transactions.filter((t) => t.type === "expense");
  const map = {};
  expenses.forEach((t) => {
    const tag = t.tag || "Other";
    map[tag] = (map[tag] || 0) + t.amount;
  });
  const total = Object.values(map).reduce((s, v) => s + v, 0);
  return Object.entries(map)
    .map(([tag, amount]) => ({
      tag,
      amount,
      percent: total > 0 ? Math.round((amount / total) * 100) : 0,
    }))
    .sort((a, b) => b.amount - a.amount);
}

// ─── Format Helpers ─────────────────────────────────────────────────

/** ₹85000 → ₹85,000 */
export function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** "2025-06-15" → "15 Jun" */
export function formatDate(dateStr) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}
