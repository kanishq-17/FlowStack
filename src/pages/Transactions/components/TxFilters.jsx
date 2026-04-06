const TAGS = ["All", "Housing", "Food", "Transport", "Shopping", "Subscriptions", "Health", "Entertainment", "Utilities"];

export default function TxFilters({ filters, onChange }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Type filter */}
      <div className="flex gap-1 p-1 bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border">
        {["all", "income", "expense"].map((type) => (
          <button
            key={type}
            onClick={() => onChange("type", type)}
            className={`px-3 py-1.5 rounded-lg text-xs font-body font-medium capitalize transition-all ${
              filters.type === type
                ? "bg-indigo text-white"
                : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* Tag filter */}
      <div className="flex gap-1.5 flex-wrap">
        {TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => onChange("tag", tag)}
            className={`px-3 py-1.5 rounded-xl text-xs font-body font-medium border transition-all ${
              filters.tag === tag
                ? "bg-indigo/10 text-indigo-400 border-indigo/30"
                : "text-gray-500 dark:text-gray-400 border-light-border dark:border-dark-border hover:border-indigo/30"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
