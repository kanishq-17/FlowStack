import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts";

// Mock multi-month data for demo
const monthlyData = [
  { month: "Feb", income: 85000, expenses: 48000 },
  { month: "Mar", income: 97000, expenses: 62000 },
  { month: "Apr", income: 85000, expenses: 55000 },
  { month: "May", income: 85000, expenses: 71000 },
  { month: "Jun", income: 97000, expenses: 54098 },
];

const tooltipStyle = {
  background: "#1a1a24",
  border: "1px solid #2e2e3d",
  borderRadius: "10px",
  fontFamily: "JetBrains Mono",
  fontSize: "12px",
  color: "#fff",
};

function formatK(val) {
  return val >= 1000 ? `₹${(val / 1000).toFixed(0)}k` : `₹${val}`;
}

export default function IncomeVsExpense() {
  return (
    <div className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
      <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base mb-5">
        Income vs Expenses
      </h2>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={monthlyData} barGap={4}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2e2e3d" vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fontFamily: "Inter", fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatK}
            tick={{ fontSize: 11, fontFamily: "JetBrains Mono", fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(val) => [`₹${val.toLocaleString("en-IN")}`, ""]}
            contentStyle={tooltipStyle}
            cursor={{ fill: "rgba(99,102,241,0.05)" }}
          />
          <Legend
            wrapperStyle={{ fontSize: "12px", fontFamily: "Inter", paddingTop: "12px" }}
          />
          <Bar dataKey="income" name="Income" fill="#22c55e" radius={[6, 6, 0, 0]} maxBarSize={40} />
          <Bar dataKey="expenses" name="Expenses" fill="#6366f1" radius={[6, 6, 0, 0]} maxBarSize={40} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
