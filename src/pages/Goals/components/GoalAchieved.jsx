import { useState } from "react";

export default function GoalAchieved({ goal, onRemark }) {
  const [remark, setRemark] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!remark.trim()) return;
    onRemark(goal.item, remark);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="bg-success/10 border border-success/20 rounded-xl p-4 text-center">
        <p className="text-2xl mb-2">🎉</p>
        <p className="font-heading font-semibold text-success text-sm">
          Achievement unlocked — {goal.item}!
        </p>
        <p className="text-xs font-body text-success/70 mt-1 italic">"{remark}"</p>
      </div>
    );
  }

  return (
    <div className="bg-success/10 border border-success/20 rounded-xl p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">🏆</span>
        <p className="font-heading font-semibold text-success text-sm">
          Goal Achieved — {goal.item}!
        </p>
      </div>
      <p className="text-xs font-body text-gray-500 dark:text-gray-400 mb-3">
        Apna experience share karo — kya feel hua?
      </p>
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Worth every rupee saved..."
          value={remark}
          onChange={(e) => setRemark(e.target.value)}
          className="flex-1 px-3 py-2 rounded-lg bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-body text-xs placeholder:text-gray-400 focus:outline-none focus:border-success transition-colors"
        />
        <button
          onClick={handleSubmit}
          className="px-3 py-2 rounded-lg text-xs font-body font-semibold bg-success text-white hover:bg-success/80 transition-colors"
        >
          Save
        </button>
      </div>
    </div>
  );
}
