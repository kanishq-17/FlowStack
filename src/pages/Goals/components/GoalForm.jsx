import { useState, useEffect } from "react";
import { useGoals } from "../../../hooks/useGoals";
import { formatINR } from "../../../utils/calculations";
import { RiCloseLine, RiLightbulbLine, RiInformationLine } from "react-icons/ri";

const empty = { item: "", cost: "", deadline: "", priority: 1, savedSoFar: 0 };

export default function GoalForm({ initial, onSave, onCancel }) {
  const { suggestDeadline, minDeadline } = useGoals();
  const [form, setForm] = useState(initial ? { ...initial, cost: initial.cost || "" } : empty);
  const [deadlineError, setDeadlineError] = useState("");
  const [suggestedDate, setSuggestedDate] = useState("");

  useEffect(() => {
    if (form.cost > 0) {
      const suggested = suggestDeadline(Number(form.cost));
      setSuggestedDate(suggested);
    }
  }, [form.cost]);

  function handleChange(key, val) {
    setForm(prev => ({ ...prev, [key]: val }));
    if (key === "deadline") setDeadlineError("");
  }

  function handleUseSuggested() {
    setForm(prev => ({ ...prev, deadline: suggestedDate }));
    setDeadlineError("");
  }

  function handleSubmit() {
    const cost = Number(form.cost);
    if (!form.item.trim() || !cost || !form.deadline) return;

    const today = new Date().toISOString().slice(0, 10);
    if (form.deadline <= today) {
      setDeadlineError("Deadline can't be in the past.");
      return;
    }

    const min = minDeadline(cost);
    if (form.deadline < min) {
      const minFormatted = new Date(min).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
      setDeadlineError(`Too soon. Earliest achievable deadline is ${minFormatted} based on your savings.`);
      return;
    }

    onSave({ ...form, cost });
  }

  const monthsNeeded = form.cost > 0 ? Math.ceil(Number(form.cost) / 25000 * 1.3) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-md bg-dark-surface rounded-2xl border border-dark-border p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-heading font-semibold text-white text-base">
            {initial ? "Edit Goal" : "New Goal"}
          </h3>
          <button onClick={onCancel} className="text-gray-500 hover:text-white transition-colors">
            <RiCloseLine className="text-xl" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Item */}
          <div>
            <label className="block text-xs font-body text-gray-500 mb-1.5">What do you want to buy?</label>
            <input
              type="text"
              placeholder="PS5, Trip to Japan, MacBook..."
              value={form.item}
              onChange={e => handleChange("item", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-dark-elevated border border-dark-border text-white font-body text-sm placeholder:text-gray-600 focus:outline-none focus:border-indigo transition-colors"
            />
          </div>

          {/* Cost */}
          <div>
            <label className="block text-xs font-body text-gray-500 mb-1.5">Estimated Cost (₹)</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-sm">₹</span>
              <input
                type="number"
                placeholder="50000"
                value={form.cost}
                onChange={e => handleChange("cost", e.target.value)}
                className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-dark-elevated border border-dark-border text-white font-mono text-sm placeholder:text-gray-600 focus:outline-none focus:border-indigo transition-colors"
              />
            </div>
          </div>

          {/* Smart deadline suggestion */}
          {suggestedDate && form.cost > 0 && (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-indigo/10 border border-indigo/20">
              <RiLightbulbLine className="text-indigo-400 text-base shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-xs font-body text-indigo-300">
                  Cashy suggests:{" "}
                  <span className="font-semibold text-white">
                    {new Date(suggestedDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  {" "}— gives you breathing room without pressure.
                </p>
                <button
                  onClick={handleUseSuggested}
                  className="mt-1.5 text-xs font-body font-medium text-indigo-400 hover:text-white transition-colors"
                >
                  Use this →
                </button>
              </div>
            </div>
          )}

          {/* Deadline */}
          <div>
            <label className="block text-xs font-body text-gray-500 mb-1.5">Your Deadline</label>
            <input
              type="date"
              value={form.deadline}
              onChange={e => handleChange("deadline", e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-dark-elevated border border-dark-border text-white font-body text-sm focus:outline-none focus:border-indigo transition-colors"
            />
            {deadlineError && (
              <div className="flex items-start gap-2 mt-1.5">
                <RiInformationLine className="text-danger text-sm shrink-0 mt-0.5" />
                <p className="text-xs font-body text-danger">{deadlineError}</p>
              </div>
            )}
          </div>

          {/* Priority */}
          <div>
            <label className="block text-xs font-body text-gray-500 mb-1.5">Priority</label>
            <div className="flex gap-2">
              {[
                { val: 1, label: "High", icon: "🔥" },
                { val: 2, label: "Medium", icon: "⚡" },
                { val: 3, label: "Low", icon: "💧" },
              ].map(p => (
                <button
                  key={p.val}
                  onClick={() => handleChange("priority", p.val)}
                  className={`flex-1 py-2 rounded-xl text-xs font-body font-medium border transition-all ${
                    form.priority === p.val
                      ? "bg-indigo text-white border-indigo"
                      : "text-gray-400 border-dark-border hover:border-indigo/50"
                  }`}
                >
                  {p.icon} {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Saved so far (edit mode) */}
          {initial && (
            <div>
              <label className="block text-xs font-body text-gray-500 mb-1.5">Saved So Far (₹)</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-sm">₹</span>
                <input
                  type="number"
                  value={form.savedSoFar}
                  onChange={e => handleChange("savedSoFar", Number(e.target.value))}
                  className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-dark-elevated border border-dark-border text-white font-mono text-sm focus:outline-none focus:border-indigo transition-colors"
                />
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={onCancel} className="flex-1 py-2.5 rounded-xl text-sm font-body text-gray-400 border border-dark-border hover:border-gray-500 transition-colors">
            Cancel
          </button>
          <button onClick={handleSubmit} className="flex-1 py-2.5 rounded-xl text-sm font-body font-semibold bg-gradient-to-r from-indigo to-cyan text-white hover:scale-[1.01] transition-all">
            {initial ? "Save Changes" : "Add Goal"}
          </button>
        </div>
      </div>
    </div>
  );
}
