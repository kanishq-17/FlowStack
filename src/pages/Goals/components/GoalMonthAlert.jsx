import { useApp } from "../../../context/AppContext";
import { formatINR } from "../../../utils/calculations";

export default function GoalMonthAlert({ goals }) {
  const { user } = useApp();

  // Check if any goal deadline is within 60 days
  const urgentGoals = goals.filter((g) => {
    const daysLeft = Math.round((new Date(g.deadline) - new Date()) / (1000 * 60 * 60 * 24));
    return daysLeft > 0 && daysLeft <= 60;
  });

  if (urgentGoals.length === 0) return null;

  return (
    <div className="bg-warning/10 border border-warning/30 rounded-xl p-4">
      <div className="flex items-start gap-3">
        <span className="text-xl">⏰</span>
        <div>
          <p className="text-sm font-heading font-semibold text-warning">
            Goal deadline approaching!
          </p>
          <div className="mt-1 space-y-1">
            {urgentGoals.map((g) => {
              const daysLeft = Math.round((new Date(g.deadline) - new Date()) / (1000 * 60 * 60 * 24));
              return (
                <p key={g.item} className="text-xs font-body text-warning/80">
                  <span className="font-semibold">{g.item}</span> — {daysLeft} days left.{" "}
                  {user.monthlySavingsTarget > 0 && (
                    <>Saving {formatINR(user.monthlySavingsTarget)}/mo. Keep it up!</>
                  )}
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
