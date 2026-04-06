import { useBudget } from "../../../hooks/useBudget";
import { formatINR } from "../../../utils/calculations";

export default function Insights() {
  const { tiers, totalExpenses, tier3UsedPercent, burnRate, remaining } = useBudget();

  const insights = [];

  // Burn rate alert
  if (burnRate.projectedMonthly > tiers.tier3) {
    insights.push({
      type: "danger",
      icon: "🔥",
      text: `At current pace, you'll spend ${formatINR(burnRate.projectedMonthly)} this month — that's ${formatINR(burnRate.projectedMonthly - tiers.tier3)} over budget.`,
    });
  }

  // High spend %
  if (tier3UsedPercent > 85) {
    insights.push({
      type: "warning",
      icon: "⚠️",
      text: `You've used ${tier3UsedPercent}% of your expense budget. Slow down.`,
    });
  }

  // Remaining is low
  if (remaining > 0 && remaining < tiers.tier3 * 0.1) {
    insights.push({
      type: "warning",
      icon: "🪫",
      text: `Only ${formatINR(remaining)} left to spend this month.`,
    });
  }

  // Negative remaining
  if (remaining < 0) {
    insights.push({
      type: "danger",
      icon: "🚨",
      text: `You've gone ${formatINR(Math.abs(remaining))} over budget! Time to stop spending.`,
    });
  }

  // Daily burn info
  insights.push({
    type: "info",
    icon: "📅",
    text: `Daily burn rate: ${formatINR(burnRate.dailyBurn)}/day. ${burnRate.daysLeft} days left this month.`,
  });

  // Savings positive
  if (tier3UsedPercent < 70) {
    insights.push({
      type: "success",
      icon: "🎉",
      text: `Great job! You're well within budget. Consider adding extra to your savings.`,
    });
  }

  const styleMap = {
    danger: "border-danger/20 bg-danger/5 text-danger",
    warning: "border-warning/20 bg-warning/5 text-warning",
    info: "border-indigo/20 bg-indigo/5 text-indigo-400",
    success: "border-success/20 bg-success/5 text-success",
  };

  return (
    <div data-cashy="insights" className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
      <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base mb-4">
        Insights & Alerts
      </h2>

      <div className="space-y-2">
        {insights.map((insight, i) => (
          <div
            key={i}
            className={`flex items-start gap-2.5 p-3 rounded-lg border text-xs font-body leading-relaxed ${styleMap[insight.type]}`}
          >
            <span className="text-sm shrink-0">{insight.icon}</span>
            <p>{insight.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
