import { formatINR } from "../../../utils/calculations";

export default function StepSavings({ data, onChange }) {
  const income = data.monthlyIncome || 0;
  const savings = data.monthlySavingsTarget || 0;
  const emergency = data.emergencyFundTarget || 0;
  const spendable = income - savings - emergency;
  const savingsPct = income > 0 ? Math.round((savings / income) * 100) : 0;
  const emergencyPct = income > 0 ? Math.round((emergency / income) * 100) : 0;
  const spendPct = income > 0 ? Math.max(0, Math.round((spendable / income) * 100)) : 0;

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="font-heading font-bold text-2xl text-gray-900 dark:text-white">
          Pehle bachao 🏦
        </h2>
        <p className="text-sm font-body text-gray-500 dark:text-gray-400 mt-1">
          Savings first — income aate hi set ho jaayega
        </p>
      </div>

      {/* Income reminder */}
      {income > 0 && (
        <div className="px-4 py-3 rounded-xl bg-indigo/10 border border-indigo/20">
          <p className="text-xs font-body text-indigo-400">
            Monthly Income:{" "}
            <span className="font-mono font-semibold">{formatINR(income)}</span>
          </p>
        </div>
      )}

      <div>
        <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-1.5">
          Monthly Savings Target (₹)
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-sm">₹</span>
          <input
            type="number"
            placeholder="25000"
            value={data.monthlySavingsTarget || ""}
            onChange={(e) => onChange("monthlySavingsTarget", Number(e.target.value))}
            className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-mono text-sm placeholder:text-gray-400 focus:outline-none focus:border-indigo transition-colors"
          />
        </div>
        <p className="text-xs text-gray-400 font-body mt-1">
          Tier 1 — untouchable savings
        </p>
      </div>

      <div>
        <label className="block text-xs font-body font-medium text-gray-600 dark:text-gray-400 mb-1.5">
          Emergency Fund Monthly Contribution (₹)
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-sm">₹</span>
          <input
            type="number"
            placeholder="10000"
            value={data.emergencyFundTarget || ""}
            onChange={(e) => onChange("emergencyFundTarget", Number(e.target.value))}
            className="w-full pl-8 pr-4 py-2.5 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-mono text-sm placeholder:text-gray-400 focus:outline-none focus:border-indigo transition-colors"
          />
        </div>
        <p className="text-xs text-gray-400 font-body mt-1">
          Tier 2 — sirf emergency mein use karo
        </p>
      </div>

      {/* Live tier preview */}
      {income > 0 && (
        <div className="mt-2 p-4 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border space-y-3">
          <p className="text-xs font-body font-medium text-gray-500 dark:text-gray-400 mb-3">
            Live Preview
          </p>

          {[
            { label: "Tier 1 — Savings", pct: savingsPct, color: "bg-indigo", amount: savings },
            { label: "Tier 2 — Emergency", pct: emergencyPct, color: "bg-goal", amount: emergency },
            {
              label: "Tier 3 — Spendable",
              pct: spendPct,
              color: spendable < 0 ? "bg-danger" : "bg-warning",
              amount: spendable,
            },
          ].map((tier) => (
            <div key={tier.label}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-body text-gray-600 dark:text-gray-400">
                  {tier.label}
                </span>
                <span className="text-xs font-mono text-gray-700 dark:text-gray-300">
                  {formatINR(tier.amount)}
                  <span className="text-gray-500 ml-1">({tier.pct}%)</span>
                </span>
              </div>
              <div className="h-1.5 bg-light-border dark:bg-dark-border rounded-full overflow-hidden">
                <div
                  className={`h-full ${tier.color} rounded-full transition-all duration-300`}
                  style={{ width: `${Math.max(0, Math.min(100, tier.pct))}%` }}
                />
              </div>
            </div>
          ))}

          {spendable < 0 && (
            <p className="text-xs font-body text-danger mt-1">
              ⚠️ Savings + Emergency income se zyada hai!
            </p>
          )}
        </div>
      )}
    </div>
  );
}
