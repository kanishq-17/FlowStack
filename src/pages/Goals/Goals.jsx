import { useState } from "react";
import { useGoals } from "../../hooks/useGoals";
import { formatINR } from "../../utils/calculations";
import GoalProgress from "./components/GoalProgress";
import GoalMonthAlert from "./components/GoalMonthAlert";
import GoalAchieved from "./components/GoalAchieved";
import GoalForm from "./components/GoalForm";
import { RiAddLine, RiFocus3Line } from "react-icons/ri";

export default function Goals() {
  const { goals, canEdit, addGoal, updateGoal, deleteGoal } = useGoals();
  const [showForm, setShowForm] = useState(false);
  const [editGoal, setEditGoal] = useState(null);
  const [remarks, setRemarks] = useState({});

  const totalTargeted = goals.reduce((s, g) => s + (g.cost || 0), 0);
  const totalSaved = goals.reduce((s, g) => s + (g.savedSoFar || 0), 0);
  const overallPct = totalTargeted > 0 ? Math.round((totalSaved / totalTargeted) * 100) : 0;

  function handleSave(formData) {
    if (editGoal) {
      updateGoal(editGoal.id, formData);
    } else {
      addGoal(formData);
    }
    setShowForm(false);
    setEditGoal(null);
  }

  function handleEdit(goal) {
    setEditGoal(goal);
    setShowForm(true);
  }

  function handleDelete(id) {
    if (window.confirm("Delete this goal?")) deleteGoal(id);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-heading font-bold text-2xl text-gray-900 dark:text-white">Goals</h1>
          <p className="text-sm font-body text-gray-500 dark:text-gray-400 mt-0.5">
            {goals.length} goals · {goals.filter(g => g.savedSoFar >= g.cost).length} achieved
          </p>
        </div>
        {canEdit && (
          <button
            data-cashy="goals-add-btn"
            onClick={() => { setEditGoal(null); setShowForm(true); }}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-body font-semibold bg-gradient-to-r from-indigo to-cyan text-white hover:scale-[1.02] transition-all shadow-lg shadow-indigo/20"
          >
            <RiAddLine className="text-base" />
            Add Goal
          </button>
        )}
      </div>

      {/* Summary stats */}
      <div data-cashy="goals-summary" className="grid grid-cols-3 gap-3">
        {[
          { label: "Total Targeted", value: formatINR(totalTargeted), color: "text-goal" },
          { label: "Total Saved", value: formatINR(totalSaved), color: "text-indigo-400" },
          { label: "Overall Progress", value: `${overallPct}%`, color: overallPct >= 50 ? "text-success" : "text-warning" },
        ].map(stat => (
          <div key={stat.label} className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-4">
            <p className="text-xs font-body text-gray-500 mb-1">{stat.label}</p>
            <p className={`text-lg font-mono font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Alert */}
      <GoalMonthAlert goals={goals} />

      {/* Empty state */}
      {goals.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <RiFocus3Line className="text-5xl text-gray-300 dark:text-gray-700 mb-4" />
          <h3 className="font-heading font-semibold text-gray-700 dark:text-gray-300 text-lg mb-2">No goals yet</h3>
          <p className="text-sm font-body text-gray-500 max-w-xs">
            Add your first goal — a gadget, a trip, anything you want to save for.
          </p>
          {canEdit && (
            <button
              onClick={() => setShowForm(true)}
              className="mt-5 flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-body font-semibold bg-gradient-to-r from-indigo to-cyan text-white hover:scale-[1.02] transition-all"
            >
              <RiAddLine />
              Add your first goal
            </button>
          )}
        </div>
      )}

      {/* Goals grid */}
      {goals.length > 0 && (
        <div data-cashy="goals-card" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {goals.map((goal, i) => (
            <div key={goal.id} className="space-y-3">
              <GoalProgress
                goal={goal}
                index={i}
                canEdit={canEdit}
                onEdit={() => handleEdit(goal)}
                onDelete={() => handleDelete(goal.id)}
              />
              {goal.savedSoFar >= goal.cost && !remarks[goal.id] && (
                <GoalAchieved goal={goal} onRemark={(_, r) => setRemarks(p => ({ ...p, [goal.id]: r }))} />
              )}
              {remarks[goal.id] && (
                <div className="px-4 py-3 bg-success/5 border border-success/20 rounded-xl">
                  <p className="text-xs font-body text-success/70 italic">"{remarks[goal.id]}"</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <GoalForm
          initial={editGoal}
          onSave={handleSave}
          onCancel={() => { setShowForm(false); setEditGoal(null); }}
        />
      )}
    </div>
  );
}
