import { useApp } from "../../../context/AppContext";
import { useGoals } from "../../../hooks/useGoals";
import { formatINR } from "../../../utils/calculations";
import { RiFocus3Line, RiCalendarLine, RiTimeLine } from "react-icons/ri";

export default function GoalCard() {
  const { goals } = useGoals();
  const topGoal = goals[0]; // highest priority

  if (!topGoal) {
    return (
      <div
        data-cashy="goal-card"
        className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5 flex flex-col items-center justify-center text-center"
      >
        <RiFocus3Line className="text-3xl text-gray-400 mb-2" />
        <p className="text-sm font-body text-gray-500">No goals yet</p>
        <p className="text-xs font-body text-gray-400 mt-1">Go to Goals to add one</p>
      </div>
    );
  }

  const today = new Date();
  const deadlineDate = new Date(topGoal.deadline);
  const daysLeft = Math.max(0, Math.round((deadlineDate - today) / (1000 * 60 * 60 * 24)));
  const isOverdue = deadlineDate < today;
  const isDanger = daysLeft < 30 && !isOverdue;
  const pct = topGoal.cost > 0 ? Math.min(100, Math.round((topGoal.savedSoFar / topGoal.cost) * 100)) : 0;

  const statusText = isOverdue ? "Overdue ⚠️" : isDanger ? "Due Soon 🔥" : pct >= 50 ? "On Track ✓" : "In Progress";
  const statusColor = isOverdue ? "text-danger bg-danger/10 border-danger/20" : isDanger ? "text-warning bg-warning/10 border-warning/20" : "text-success bg-success/10 border-success/20";

  const deadlineFormatted = deadlineDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div
      data-cashy="goal-card"
      className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5"
    >
      <div className="flex items-start justify-between mb-4">
        <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base">Priority Goal</h2>
        <span className={`text-xs font-body font-medium px-2 py-0.5 rounded-full border ${statusColor}`}>
          {statusText}
        </span>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-goal/10 border border-goal/20 flex items-center justify-center">
          <RiFocus3Line className="text-goal text-xl" />
        </div>
        <div>
          <h3 className="font-heading font-semibold text-gray-900 dark:text-white">{topGoal.item}</h3>
          <p className="text-xs font-mono text-goal">{formatINR(topGoal.cost)}</p>
        </div>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <div className="flex justify-between mb-1">
          <span className="text-xs font-body text-gray-500">Saved</span>
          <span className="text-xs font-mono text-gray-700 dark:text-gray-300">{formatINR(topGoal.savedSoFar)} / {formatINR(topGoal.cost)}</span>
        </div>
        <div className="h-2 bg-light-border dark:bg-dark-border rounded-full overflow-hidden">
          <div className="h-full bg-goal rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
        </div>
        <p className="text-xs font-mono text-goal mt-1">{pct}%</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-light-base dark:bg-dark-elevated rounded-lg p-3 flex items-center gap-2">
          <RiCalendarLine className="text-gray-400 shrink-0" />
          <div>
            <p className="text-[10px] font-body text-gray-500">Deadline</p>
            <p className="text-xs font-mono text-gray-800 dark:text-gray-200">{deadlineFormatted}</p>
          </div>
        </div>
        <div className="bg-light-base dark:bg-dark-elevated rounded-lg p-3 flex items-center gap-2">
          <RiTimeLine className="text-gray-400 shrink-0" />
          <div>
            <p className="text-[10px] font-body text-gray-500">Days Left</p>
            <p className={`text-xs font-mono font-medium ${isOverdue ? "text-danger" : isDanger ? "text-warning" : "text-gray-800 dark:text-gray-200"}`}>
              {isOverdue ? "Overdue!" : `${daysLeft} days`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
