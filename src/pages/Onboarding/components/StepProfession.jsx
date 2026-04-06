export default function StepProfession({ data, onChange }) {
  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-white">
          Kya karte ho? 💼
        </h2>
        <p className="text-sm font-body text-gray-500 dark:text-gray-400 mt-1">
          Profession aur income details
        </p>
      </div>

      <div>
        <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-1.5">
          Primary Profession
        </label>
        <input
          type="text"
          placeholder="Software Engineer"
          value={data.professionPrimary || ""}
          onChange={(e) => onChange("professionPrimary", e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-body text-sm placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none focus:border-indigo transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-1.5">
          Secondary / Side Income{" "}
          <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <input
          type="text"
          placeholder="Freelance Designer, YouTube, etc."
          value={data.professionSecondary || ""}
          onChange={(e) => onChange("professionSecondary", e.target.value)}
          className="w-full px-4 py-2.5 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-body text-sm placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none focus:border-indigo transition-colors"
        />
      </div>

      <div>
        <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-1.5">
          Monthly Income (₹)
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-sm">
            ₹
          </span>
          <input
            type="number"
            placeholder="85000"
            value={data.monthlyIncome || ""}
            onChange={(e) => onChange("monthlyIncome", Number(e.target.value))}
            className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-mono text-sm placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none focus:border-indigo transition-colors"
          />
        </div>
        {data.monthlyIncome > 0 && (
          <p className="text-xs font-mono text-gray-400 mt-1.5">
            ≈ ₹{Math.round(data.monthlyIncome / 12).toLocaleString("en-IN")}/year
          </p>
        )}
      </div>
    </div>
  );
}
