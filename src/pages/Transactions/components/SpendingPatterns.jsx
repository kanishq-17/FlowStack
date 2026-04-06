import { useBudget } from "../../../hooks/useBudget";
import { formatINR } from "../../../utils/calculations";

const COLORS = ["#6366f1","#06b6d4","#8b5cf6","#f59e0b","#22c55e","#ef4444","#ec4899","#64748b"];

export default function SpendingPatterns() {
  const { categoryBreakdown, burnRate, tiers, tier3UsedPercent } = useBudget();

  const mostExpensive = categoryBreakdown[0];
  const dangerSignals = [];
  if (tier3UsedPercent > 90) dangerSignals.push("Budget 90%+ exhausted");
  if (burnRate.projectedMonthly > tiers.tier3) dangerSignals.push(`Projected overspend: ${formatINR(burnRate.projectedMonthly - tiers.tier3)}`);
  if (burnRate.dailyBurn > tiers.tier3 / 30) dangerSignals.push(`Daily burn too high: ${formatINR(burnRate.dailyBurn)}/day`);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mt-4">
      {/* Category breakdown */}
      <div data-cashy="tx-patterns" className="lg:col-span-2 bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
        <h3 className="font-heading font-semibold text-gray-900 dark:text-white text-sm mb-4">Category Breakdown</h3>
        {categoryBreakdown.length === 0 ? (
          <p className="text-sm font-body text-gray-400 text-center py-6">No expense data yet</p>
        ) : (
          <div className="space-y-2.5">
            {categoryBreakdown.map((cat, i) => (
              <div key={cat.tag}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="text-xs font-body text-gray-700 dark:text-gray-300">{cat.tag}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-gray-500">{cat.percent}%</span>
                    <span className="text-xs font-mono font-medium text-gray-800 dark:text-gray-200">{formatINR(cat.amount)}</span>
                  </div>
                </div>
                <div className="h-1.5 bg-light-border dark:bg-dark-border rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-500" style={{ width: `${cat.percent}%`, background: COLORS[i % COLORS.length] }} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right column */}
      <div className="space-y-4">
        {/* Burn Rate */}
        <div className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-4">
          <h3 className="font-heading font-semibold text-gray-900 dark:text-white text-sm mb-3">Burn Rate</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-body text-gray-500">Daily avg</span>
              <span className="text-sm font-mono font-semibold text-warning">{formatINR(burnRate.dailyBurn)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-body text-gray-500">Projected monthly</span>
              <span className={`text-sm font-mono font-semibold ${burnRate.projectedMonthly > tiers.tier3 ? "text-danger" : "text-gray-800 dark:text-gray-200"}`}>
                {formatINR(burnRate.projectedMonthly)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs font-body text-gray-500">Days left</span>
              <span className="text-sm font-mono text-gray-700 dark:text-gray-300">{burnRate.daysLeft}</span>
            </div>
          </div>
        </div>

        {/* Biggest spend */}
        {mostExpensive && (
          <div className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-4">
            <h3 className="font-heading font-semibold text-gray-900 dark:text-white text-sm mb-2">Biggest Spend</h3>
            <p className="text-xl font-mono font-bold text-danger">{formatINR(mostExpensive.amount)}</p>
            <p className="text-xs font-body text-gray-500 mt-0.5">{mostExpensive.tag} — {mostExpensive.percent}% of total</p>
          </div>
        )}

        {/* Danger signals */}
        {dangerSignals.length > 0 && (
          <div data-cashy="tx-danger" className="bg-danger/5 rounded-xl border border-danger/20 p-4">
            <h3 className="font-heading font-semibold text-danger text-sm mb-2">Danger Signals</h3>
            <div className="space-y-1.5">
              {dangerSignals.map((s, i) => (
                <p key={i} className="text-xs font-body text-danger/80">⚠ {s}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
