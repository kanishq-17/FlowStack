import {
  BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid,
} from "recharts";

const categoryData = [
  { month: "Feb", Food: 8200, Housing: 18500, Transport: 4200, Shopping: 5100, Subscriptions: 2800, Health: 4000, Entertainment: 3200 },
  { month: "Mar", Food: 11000, Housing: 18500, Transport: 6200, Shopping: 8000, Subscriptions: 2800, Health: 8500, Entertainment: 4500 },
  { month: "Apr", Food: 9500, Housing: 18500, Transport: 5100, Shopping: 3200, Subscriptions: 2800, Health: 0, Entertainment: 2200 },
  { month: "May", Food: 13000, Housing: 18500, Transport: 7200, Shopping: 12000, Subscriptions: 2800, Health: 4000, Entertainment: 6500 },
  { month: "Jun", Food: 7150, Housing: 18500, Transport: 5600, Shopping: 8000, Subscriptions: 4197, Health: 8500, Entertainment: 2200 },
];

const CATEGORY_COLORS = {
  Housing: "#6366f1",
  Food: "#f59e0b",
  Transport: "#06b6d4",
  Shopping: "#ec4899",
  Subscriptions: "#8b5cf6",
  Health: "#22c55e",
  Entertainment: "#ef4444",
};

const tooltipStyle = {
  background: "#1a1a24",
  border: "1px solid #2e2e3d",
  borderRadius: "10px",
  fontFamily: "JetBrains Mono",
  fontSize: "11px",
  color: "#fff",
};

export default function CategoryTrend() {
  return (
    <div className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
      <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base mb-5">
        Category Trend (5 Months)
      </h2>

      <ResponsiveContainer width="100%" height={240}>
        <BarChart data={categoryData} barSize={32}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2e2e3d" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fontFamily: "Inter", fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            tick={{ fontSize: 10, fontFamily: "JetBrains Mono", fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(val, name) => [`₹${val.toLocaleString("en-IN")}`, name]}
            contentStyle={tooltipStyle}
            cursor={{ fill: "rgba(99,102,241,0.05)" }}
          />
          {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
            <Bar key={cat} dataKey={cat} stackId="a" fill={color} />
          ))}
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex flex-wrap gap-3 mt-4">
        {Object.entries(CATEGORY_COLORS).map(([cat, color]) => (
          <div key={cat} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: color }} />
            <span className="text-xs font-body text-gray-500 dark:text-gray-400">{cat}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
