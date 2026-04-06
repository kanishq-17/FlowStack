import { useBudget } from "../../../hooks/useBudget";
import { formatINR } from "../../../utils/calculations";

const tiers = (data) => [
  {
    number: "01",
    label: "Savings — Tier 1",
    sub: "Untouchable. Set it, forget it.",
    amount: data.tiers.tier1,
    total: data.tiers.total,
    percent: Math.round((data.tiers.tier1 / data.tiers.total) * 100),
    barColor: "bg-indigo",
    textColor: "text-indigo-400",
    pill: "bg-indigo/10 text-indigo-400 border-indigo/20",
  },
  {
    number: "02",
    label: "Emergency Fund — Tier 2",
    sub: "Backup. Sirf emergency mein.",
    amount: data.tiers.tier2,
    total: data.tiers.total,
    percent: Math.round((data.tiers.tier2 / data.tiers.total) * 100),
    barColor: "bg-goal",
    textColor: "text-goal",
    pill: "bg-goal/10 text-goal border-goal/20",
  },
  {
    number: "03",
    label: "Expense Budget — Tier 3",
    sub: `${formatINR(data.totalExpenses)} spent of ${formatINR(data.tiers.tier3)}`,
    amount: data.tiers.tier3,
    total: data.tiers.total,
    percent: data.tier3UsedPercent,
    barColor: data.tier3UsedPercent > 90 ? "bg-danger" : "bg-warning",
    textColor: data.tier3UsedPercent > 90 ? "text-danger" : "text-warning",
    pill:
      data.tier3UsedPercent > 90
        ? "bg-danger/10 text-danger border-danger/20"
        : "bg-warning/10 text-warning border-warning/20",
  },
];

function ProgressBar({ percent, barColor }) {
  return (
    <div className="h-2 w-full bg-light-border dark:bg-dark-border rounded-full overflow-hidden">
      <div
        className={`h-full ${barColor} rounded-full transition-all duration-700`}
        style={{ width: `${Math.min(100, percent)}%` }}
      />
    </div>
  );
}

export default function BudgetStatus() {
  const data = useBudget();

  return (
    <div data-cashy="budget-status"
      className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
      <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base mb-5">
        3-Tier Budget
      </h2>

      <div className="space-y-5">
        {tiers(data).map((tier) => (
          <div key={tier.number}>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`text-xs font-mono font-medium ${tier.textColor}`}>
                  {tier.number}
                </span>
                <div>
                  <p className="text-sm font-body font-medium text-gray-800 dark:text-gray-200">
                    {tier.label}
                  </p>
                  <p className="text-xs font-body text-gray-500 dark:text-gray-500">{tier.sub}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-mono font-semibold px-2 py-0.5 rounded-full border ${tier.pill}`}
                >
                  {tier.percent}%
                </span>
                <span className="text-sm font-mono text-gray-700 dark:text-gray-300">
                  {formatINR(tier.amount)}
                </span>
              </div>
            </div>
            <ProgressBar percent={tier.percent} barColor={tier.barColor} />
          </div>
        ))}
      </div>
    </div>
  );
}
