import { formatINR } from "../../../utils/calculations";
import { RiEditLine, RiDeleteBinLine, RiTimeLine, RiCalendarLine } from "react-icons/ri";

const priorityLabel = { 1: "High", 2: "Medium", 3: "Low" };
const priorityColor = { 1: "text-danger border-danger/30 bg-danger/10", 2: "text-warning border-warning/30 bg-warning/10", 3: "text-cyan-400 border-cyan/30 bg-cyan/10" };

export default function GoalProgress({ goal, index, canEdit, onEdit, onDelete }) {
  const { item, cost, deadline, priority, savedSoFar = 0 } = goal;
  const pct = cost > 0 ? Math.min(100, Math.round((savedSoFar / cost) * 100)) : 0;

  const today = new Date();
  const deadlineDate = new Date(deadline);
  const daysLeft = Math.max(0, Math.round((deadlineDate - today) / (1000 * 60 * 60 * 24)));
  const isOverdue = deadlineDate < today;
  const isDanger = daysLeft < 30 && !isOverdue && pct < 80;
  const isOnTrack = !isOverdue && !isDanger;

  const statusText = isOverdue ? "Overdue" : isDanger ? "Behind Schedule" : pct === 100 ? "Achieved!" : "On Track";
  const statusStyle = isOverdue ? "text-danger bg-danger/10 border-danger/20"
    : isDanger ? "text-warning bg-warning/10 border-warning/20"
    : pct === 100 ? "text-success bg-success/10 border-success/20"
    : "text-success bg-success/10 border-success/20";
  const barColor = isOverdue ? "bg-danger" : isDanger ? "bg-warning" : pct === 100 ? "bg-success" : "bg-indigo";
  const cardBorder = isOverdue ? "border-danger/20" : isDanger ? "border-warning/20" : "border-light-border dark:border-dark-border";

  const deadlineStr = deadlineDate.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className={`bg-light-card dark:bg-dark-card rounded-xl border ${cardBorder} p-5 group transition-all hover:scale-[1.005]`}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-goal/10 border border-goal/20 flex items-center justify-center font-mono text-xs text-goal font-bold shrink-0">
            #{index + 1}
          </div>
          <div>
            <h3 className="font-heading font-semibold text-gray-900 dark:text-white text-sm">{item}</h3>
            <span className={`text-[10px] font-body font-medium px-1.5 py-0.5 rounded-full border ${priorityColor[priority] || priorityColor[2]}`}>
              {priorityLabel[priority] || "Medium"} Priority
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className={`text-[10px] font-body font-medium px-2 py-0.5 rounded-full border ${statusStyle}`}>
            {statusText}
          </span>
          {canEdit && (
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button onClick={onEdit} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-indigo-400 hover:bg-indigo/10 transition-all">
                <RiEditLine className="text-sm" />
              </button>
              <button onClick={onDelete} className="w-7 h-7 rounded-lg flex items-center justify-center text-gray-400 hover:text-danger hover:bg-danger/10 transition-all">
                <RiDeleteBinLine className="text-sm" />
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-body text-gray-500">Progress</span>
        <span className="text-xs font-mono text-gray-700 dark:text-gray-300">
          {formatINR(savedSoFar)} / {formatINR(cost)}
        </span>
      </div>
      <div className="h-2.5 bg-light-border dark:bg-dark-border rounded-full overflow-hidden mb-1">
        <div className={`h-full ${barColor} rounded-full transition-all duration-700`} style={{ width: `${pct}%` }} />
      </div>
      <p className={`text-[10px] font-mono mb-4 ${barColor.replace("bg-", "text-")}`}>{pct}% complete</p>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-light-base dark:bg-dark-elevated rounded-lg p-2.5 flex items-center gap-2">
          <RiCalendarLine className="text-gray-400 shrink-0" />
          <div>
            <p className="text-[10px] font-body text-gray-500">Deadline</p>
            <p className="text-xs font-mono text-gray-800 dark:text-gray-200">{deadlineStr}</p>
          </div>
        </div>
        <div className="bg-light-base dark:bg-dark-elevated rounded-lg p-2.5 flex items-center gap-2">
          <RiTimeLine className="text-gray-400 shrink-0" />
          <div>
            <p className="text-[10px] font-body text-gray-500">Time Left</p>
            <p className={`text-xs font-mono font-medium ${isOverdue ? "text-danger" : isDanger ? "text-warning" : "text-gray-800 dark:text-gray-200"}`}>
              {isOverdue ? "Overdue!" : `${daysLeft} days`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
