import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { useBudget } from "../../../hooks/useBudget";
import { formatINR } from "../../../utils/calculations";

const COLORS = [
  "#6366f1", "#06b6d4", "#8b5cf6", "#f59e0b",
  "#22c55e", "#ef4444", "#ec4899", "#64748b",
];

export default function MiniChart() {
  const { categoryBreakdown } = useBudget();

  return (
    <div data-cashy="mini-chart" className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
      <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base mb-4">
        Spending by Category
      </h2>

      <div className="flex items-center gap-4">
        {/* Donut chart */}
        <div className="w-28 h-28 shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={categoryBreakdown}
                dataKey="amount"
                nameKey="tag"
                cx="50%"
                cy="50%"
                innerRadius={28}
                outerRadius={52}
                strokeWidth={0}
              >
                {categoryBreakdown.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(val) => formatINR(val)}
                contentStyle={{
                  background: "#1a1a24",
                  border: "1px solid #2e2e3d",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontFamily: "JetBrains Mono",
                  color: "#fff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-1.5">
          {categoryBreakdown.slice(0, 5).map((cat, i) => (
            <div key={cat.tag} className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: COLORS[i % COLORS.length] }}
                />
                <span className="text-xs font-body text-gray-600 dark:text-gray-400">{cat.tag}</span>
              </div>
              <span className="text-xs font-mono text-gray-700 dark:text-gray-300">
                {cat.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
