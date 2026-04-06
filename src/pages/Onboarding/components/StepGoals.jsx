const INTERESTS = [
  "Tech", "Travel", "Food", "Books", "Music", "Gaming",
  "Fitness", "Movies", "Fashion", "Photography", "Coffee", "Investing",
];

export default function StepGoals({ data, onChange }) {
  const selectedInterests = data.interests || [];

  function toggleInterest(interest) {
    if (selectedInterests.includes(interest)) {
      onChange("interests", selectedInterests.filter((i) => i !== interest));
    } else {
      onChange("interests", [...selectedInterests, interest]);
    }
  }

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-white">
          Kya chahiye tumhe? 🎯
        </h2>
        <p className="text-sm font-body text-gray-500 dark:text-gray-400 mt-1">
          Goal set karo aur apne interests batao
        </p>
      </div>

      <div>
        <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-1.5">
          Priority Goal Item
        </label>
        <input
          type="text"
          placeholder="MacBook Pro, Trip to Japan, New Bike..."
          value={data.goalItem || ""}
          onChange={(e) => onChange("goalItem", e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-body text-sm placeholder:text-gray-400 focus:outline-none focus:border-indigo transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-1.5">
          Estimated Cost (₹)
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-sm">₹</span>
          <input
            type="number"
            placeholder="180000"
            value={data.goalCost || ""}
            onChange={(e) => onChange("goalCost", Number(e.target.value))}
            className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-mono text-sm placeholder:text-gray-400 focus:outline-none focus:border-indigo transition-colors"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-1.5">
          Target Deadline
        </label>
        <input
          type="date"
          value={data.goalDeadline || ""}
          onChange={(e) => onChange("goalDeadline", e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-body text-sm focus:outline-none focus:border-indigo transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-1.5">
          Priority
        </label>
        <div className="flex gap-2">
          {[1, 2, 3].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => onChange("goalPriority", p)}
              className={`flex-1 py-2 rounded-xl text-sm font-body font-medium border transition-all ${
                data.goalPriority === p
                  ? "bg-indigo text-white border-indigo"
                  : "bg-light-base dark:bg-dark-elevated border-light-border dark:border-dark-border text-gray-600 dark:text-gray-400 hover:border-indigo/50"
              }`}
            >
              {p === 1 ? "🔥 High" : p === 2 ? "⚡ Medium" : "💧 Low"}
            </button>
          ))}
        </div>
      </div>

      {/* Interests */}
      <div>
        <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-2">
          Interests{" "}
          <span className="text-gray-400 font-normal">(select all that apply)</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {INTERESTS.map((interest) => {
            const selected = selectedInterests.includes(interest);
            return (
              <button
                key={interest}
                type="button"
                onClick={() => toggleInterest(interest)}
                className={`px-3 py-1.5 rounded-full text-xs font-body font-medium border transition-all ${
                  selected
                    ? "bg-indigo/10 text-indigo-400 border-indigo/30"
                    : "bg-light-base dark:bg-dark-elevated text-gray-500 dark:text-gray-400 border-light-border dark:border-dark-border hover:border-indigo/30"
                }`}
              >
                {selected ? "✓ " : ""}{interest}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
