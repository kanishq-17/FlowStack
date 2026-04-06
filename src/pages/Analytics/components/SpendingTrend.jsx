import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine,
} from "recharts";
import { useApp } from "../../../context/AppContext";
import { getTierBudget } from "../../../utils/calculations";

function buildDailyData(transactions) {
  const expenses = transactions.filter((t) => t.type === "expense");
  const map = {};
  expenses.forEach((t) => {
    const day = new Date(t.date).getDate();
    map[day] = (map[day] || 0) + t.amount;
  });

  // Cumulative
  let cumulative = 0;
  return Array.from({ length: 23 }, (_, i) => {
    const day = i + 1;
    cumulative += map[day] || 0;
    return { day: `${day}`, cumulative };
  });
}

const tooltipStyle = {
  background: "#1a1a24",
  border: "1px solid #2e2e3d",
  borderRadius: "10px",
  fontFamily: "JetBrains Mono",
  fontSize: "12px",
  color: "#fff",
};

export default function SpendingTrend() {
  const { user, transactions } = useApp();
  const { tier3 } = getTierBudget(user);
  const data = buildDailyData(transactions);

  return (
    <div className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base">
          Cumulative Spending Trend
        </h2>
        <span className="text-xs font-body text-gray-500">June 2025</span>
      </div>
      <ResponsiveContainer width="100%" height={220}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2e2e3d" vertical={false} />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 10, fontFamily: "JetBrains Mono", fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
            interval={4}
          />
          <YAxis
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            tick={{ fontSize: 10, fontFamily: "JetBrains Mono", fill: "#6b7280" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(val) => [`₹${val.toLocaleString("en-IN")}`, "Spent"]}
            contentStyle={tooltipStyle}
          />
          {/* Budget limit line */}
          <ReferenceLine
            y={tier3}
            stroke="#ef4444"
            strokeDasharray="4 4"
            label={{ value: "Budget Limit", position: "insideTopRight", fontSize: 10, fill: "#ef4444", fontFamily: "Inter" }}
          />
          <Line
            type="monotone"
            dataKey="cumulative"
            stroke="#6366f1"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: "#6366f1" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
