import { useBudget } from "../../../hooks/useBudget";
import { formatINR } from "../../../utils/calculations";
import { RiMoneyDollarCircleLine, RiBankLine, RiShoppingBag3Line, RiWalletLine } from "react-icons/ri";

export default function SummaryCards() {
  const { tiers, totalIncome, totalExpenses, remaining, tier3UsedPercent } = useBudget();

  const cards = [
    {
      label: "Monthly Income",
      value: formatINR(totalIncome || tiers.total),
      sub: "This month",
      color: "text-success",
      bg: "bg-success/10",
      border: "border-success/20",
      Icon: RiMoneyDollarCircleLine,
      target: "summary-income",
    },
    {
      label: "Savings Target",
      value: formatINR(tiers.tier1),
      sub: "Locked away",
      color: "text-indigo-400",
      bg: "bg-indigo/10",
      border: "border-indigo/20",
      Icon: RiBankLine,
      target: "summary-savings",
    },
    {
      label: "Total Spent",
      value: formatINR(totalExpenses),
      sub: `${tier3UsedPercent}% of budget`,
      color: tier3UsedPercent > 90 ? "text-danger" : "text-warning",
      bg: tier3UsedPercent > 90 ? "bg-danger/10" : "bg-warning/10",
      border: tier3UsedPercent > 90 ? "border-danger/20" : "border-warning/20",
      Icon: RiShoppingBag3Line,
      target: "summary-spent",
    },
    {
      label: "Remaining",
      value: formatINR(remaining),
      sub: "To spend",
      color: remaining < 0 ? "text-danger" : "text-cyan-400",
      bg: remaining < 0 ? "bg-danger/10" : "bg-cyan/10",
      border: remaining < 0 ? "border-danger/20" : "border-cyan/20",
      Icon: RiWalletLine,
      target: "summary-remaining",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((card) => (
        <div
          key={card.label}
          data-cashy={card.target}
          className={`rounded-xl border ${card.border} ${card.bg} p-4 transition-all hover:scale-[1.01]`}
        >
          <div className="flex items-start justify-between mb-3">
            <p className="text-xs font-body text-gray-500 dark:text-gray-400">{card.label}</p>
            <card.Icon className={`text-lg ${card.color}`} />
          </div>
          <p className={`font-mono font-semibold text-xl ${card.color}`}>{card.value}</p>
          <p className="text-xs font-body text-gray-500 dark:text-gray-400 mt-1">{card.sub}</p>
        </div>
      ))}
    </div>
  );
}
