import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";

const features = [
  {
    icon: "🏦",
    title: "3-Tier Money System",
    desc: "Savings → Emergency → Expenses. Pehle bachao, phir kharcho.",
  },
  {
    icon: "🎯",
    title: "Goal Tracking",
    desc: "MacBook, bike, trip — deadline set karo aur track karo.",
  },
  {
    icon: "📊",
    title: "Spending Analytics",
    desc: "Category breakdown, burn rate, danger signals — sab ek jagah.",
  },
  {
    icon: "⚡",
    title: "Savings First",
    desc: "Income aate hi savings cut ho jaaye — baki sab baad mein.",
  },
];

export default function Landing() {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useApp();
  const heroRef = useRef(null);

  // Simple fade-in on mount
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    requestAnimationFrame(() => {
      el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
  }, []);

  return (
    <div className="min-h-screen bg-dark-base text-white relative overflow-hidden">
      {/* Background gradient orbs */}
      <div className="absolute top-[-10%] left-[-5%] w-[500px] h-[500px] rounded-full bg-indigo/10 blur-[120px] pointer-events-none" />
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] rounded-full bg-cyan/10 blur-[100px] pointer-events-none" />

      {/* Top bar */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo to-cyan flex items-center justify-center shadow-lg shadow-indigo/30">
            <span className="text-white text-sm font-heading font-bold">F</span>
          </div>
          <span className="font-heading font-bold text-white text-xl tracking-tight">
            FlowStack
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="text-gray-400 hover:text-white transition-colors text-lg"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-4 py-2 text-sm font-body font-medium text-gray-300 hover:text-white border border-dark-border hover:border-gray-500 rounded-lg transition-all"
          >
            Demo →
          </button>
        </div>
      </div>

      {/* Hero */}
      <div
        ref={heroRef}
        className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-16 text-center"
      >
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo/30 bg-indigo/10 text-indigo-400 text-xs font-body font-medium mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
          Personal Finance, Structured
        </div>

        {/* Headline */}
        <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight mb-6">
          Your money,{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-cyan to-indigo-400 bg-clip-text text-transparent">
            structured.
          </span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl font-body max-w-xl mx-auto mb-10 leading-relaxed">
          Organize your money in three tier system —{" "}
          <span className="text-white font-medium">
            Savings, Emergency, Expenses.
          </span>{" "}
          First Save, then Spend
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            onClick={() => navigate("/onboarding")}
            className="px-7 py-3.5 bg-gradient-to-r from-indigo to-cyan text-white font-body font-semibold rounded-xl shadow-lg shadow-indigo/25 hover:shadow-indigo/40 hover:scale-[1.02] transition-all text-sm"
          >
            Get Started — Free
          </button>
          <button
            onClick={() => navigate("/dashboard")}
            className="px-7 py-3.5 text-gray-300 hover:text-white font-body font-medium rounded-xl border border-dark-border hover:border-gray-500 transition-all text-sm"
          >
            Try Demo Mode
          </button>
        </div>
      </div>

      {/* Mock dashboard preview strip */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 mb-20">
        <div className="rounded-2xl border border-dark-border bg-dark-surface/60 backdrop-blur p-6 shadow-2xl shadow-black/50">
          {/* Fake browser bar */}
          <div className="flex items-center gap-2 mb-4 pb-4 border-b border-dark-border">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-danger/60" />
              <div className="w-3 h-3 rounded-full bg-warning/60" />
              <div className="w-3 h-3 rounded-full bg-success/60" />
            </div>
            <div className="flex-1 mx-4 h-6 rounded-md bg-dark-elevated flex items-center px-3">
              <span className="text-gray-500 text-xs font-mono">
                flowstack.app/dashboard
              </span>
            </div>
          </div>

          {/* Mock summary cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              {
                label: "Monthly Income",
                amount: "₹85,000",
                color: "text-success",
              },
              {
                label: "Savings Done",
                amount: "₹25,000",
                color: "text-indigo-400",
              },
              {
                label: "Spent So Far",
                amount: "₹54,098",
                color: "text-warning",
              },
              { label: "Remaining", amount: "₹5,902", color: "text-cyan-400" },
            ].map((card) => (
              <div
                key={card.label}
                className="bg-dark-card rounded-xl p-4 border border-dark-border"
              >
                <p className="text-gray-500 text-xs font-body mb-1">
                  {card.label}
                </p>
                <p className={`font-mono font-semibold text-lg ${card.color}`}>
                  {card.amount}
                </p>
              </div>
            ))}
          </div>

          {/* Fake progress bars */}
          <div className="mt-4 space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 font-body w-24 shrink-0">
                Savings Tier
              </span>
              <div className="flex-1 h-2 bg-dark-elevated rounded-full overflow-hidden">
                <div className="h-full w-[29%] bg-indigo rounded-full" />
              </div>
              <span className="text-xs font-mono text-indigo-400 w-10 text-right">
                29%
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 font-body w-24 shrink-0">
                Emergency
              </span>
              <div className="flex-1 h-2 bg-dark-elevated rounded-full overflow-hidden">
                <div className="h-full w-[50%] bg-goal rounded-full" />
              </div>
              <span className="text-xs font-mono text-goal w-10 text-right">
                50%
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-gray-500 font-body w-24 shrink-0">
                Expenses
              </span>
              <div className="flex-1 h-2 bg-dark-elevated rounded-full overflow-hidden">
                <div className="h-full w-[90%] bg-warning rounded-full" />
              </div>
              <span className="text-xs font-mono text-warning w-10 text-right">
                90%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pb-24">
        <h2 className="font-heading font-bold text-2xl text-center text-white mb-10">
          Everything at one place.
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-dark-card border border-dark-border rounded-xl p-5 hover:border-indigo/40 transition-colors group"
            >
              <div className="text-2xl mb-3">{f.icon}</div>
              <h3 className="font-heading font-semibold text-white text-sm mb-1.5 group-hover:text-indigo-400 transition-colors">
                {f.title}
              </h3>
              <p className="text-gray-500 text-xs font-body leading-relaxed">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 border-t border-dark-border py-6 text-center">
        <p className="text-gray-600 text-xs font-body">
          FlowStack — Your money, structured. &nbsp;·&nbsp; No backend. No
          tracking. Just clarity.
        </p>
      </div>
    </div>
  );
}
