import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { formatINR } from "../../utils/calculations";
import { RiSunLine, RiMoonLine, RiUserLine, RiBankLine, RiShieldCheckLine } from "react-icons/ri";

export default function UserSettings() {
  const { user, setUser, theme, toggleTheme, mode, toggleMode } = useApp();
  const [form, setForm] = useState(user ? { ...user } : {
    name: "", age: "", email: "",
    profession: { primary: "", secondary: "" },
    monthlyIncome: "", monthlySavingsTarget: "", emergencyFundTarget: "",
  });
  const [saved, setSaved] = useState(false);

  function handleChange(key, value) { setForm(p => ({ ...p, [key]: value })); }
  function handleProf(key, value) { setForm(p => ({ ...p, profession: { ...p.profession, [key]: value } })); }

  function handleSave() {
    setUser({ ...form, age: Number(form.age), monthlyIncome: Number(form.monthlyIncome), monthlySavingsTarget: Number(form.monthlySavingsTarget), emergencyFundTarget: Number(form.emergencyFundTarget) });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const income = Number(form.monthlyIncome) || 0;
  const savings = Number(form.monthlySavingsTarget) || 0;
  const emergency = Number(form.emergencyFundTarget) || 0;
  const spendable = income - savings - emergency;

  const inputClass = "w-full px-4 py-2.5 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border text-gray-900 dark:text-white font-body text-sm placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:outline-none focus:border-indigo transition-colors";

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="font-heading font-bold text-2xl text-gray-900 dark:text-white">Settings</h1>
        <p className="text-sm font-body text-gray-500 dark:text-gray-400 mt-0.5">Account details and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LEFT COLUMN */}
        <div className="space-y-5">
          {/* Appearance */}
          <div className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
            <div className="flex items-center gap-2 mb-4">
              <RiShieldCheckLine className="text-indigo-400 text-base" />
              <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base">Appearance</h2>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-light-border dark:border-dark-border">
              <div className="flex items-center gap-3">
                {theme === "dark" ? <RiMoonLine className="text-indigo-400" /> : <RiSunLine className="text-warning" />}
                <div>
                  <p className="text-sm font-body font-medium text-gray-800 dark:text-gray-200">Theme</p>
                  <p className="text-xs font-body text-gray-500">{theme === "dark" ? "Dark mode" : "Light mode"}</p>
                </div>
              </div>
              <button onClick={toggleTheme} className={`relative w-11 h-6 rounded-full transition-all duration-300 ${theme === "dark" ? "bg-indigo" : "bg-gray-300 dark:bg-gray-600"}`}>
                <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-all duration-300 ${theme === "dark" ? "left-5" : "left-0.5"}`} />
              </button>
            </div>

            <div className="flex items-center justify-between pt-3">
              <div>
                <p className="text-sm font-body font-medium text-gray-800 dark:text-gray-200">Mode</p>
                <p className="text-xs font-body text-gray-500">{mode === "demo" ? "Demo — read only" : "My Dashboard — full control"}</p>
              </div>
              <button onClick={toggleMode} className={`px-3 py-1.5 rounded-lg text-xs font-body font-semibold border transition-all ${mode === "myDashboard" ? "bg-indigo text-white border-indigo" : "text-gray-500 dark:text-gray-400 border-light-border dark:border-dark-border hover:border-indigo"}`}>
                {mode === "demo" ? "Go to My Dashboard" : "Switch to Demo"}
              </button>
            </div>
          </div>

          {/* Personal info */}
          <div className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
            <div className="flex items-center gap-2 mb-4">
              <RiUserLine className="text-indigo-400 text-base" />
              <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base">Personal Info</h2>
            </div>
            <div className="space-y-3">
              {[
                { key: "name", label: "Full Name", type: "text", placeholder: "Arjun Mehta" },
                { key: "age", label: "Age", type: "number", placeholder: "27" },
                { key: "email", label: "Email", type: "email", placeholder: "arjun@gmail.com" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-xs font-body text-gray-500 mb-1.5">{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} value={form[f.key] || ""} onChange={e => handleChange(f.key, e.target.value)} className={inputClass} />
                </div>
              ))}
              <div>
                <label className="block text-xs font-body text-gray-500 mb-1.5">Primary Profession</label>
                <input type="text" placeholder="Software Engineer" value={form.profession?.primary || ""} onChange={e => handleProf("primary", e.target.value)} className={inputClass} />
              </div>
              <div>
                <label className="block text-xs font-body text-gray-500 mb-1.5">Secondary / Side Work <span className="text-gray-400">(optional)</span></label>
                <input type="text" placeholder="Freelancing, YouTube..." value={form.profession?.secondary || ""} onChange={e => handleProf("secondary", e.target.value)} className={inputClass} />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="space-y-5">
          {/* Financial settings */}
          <div className="bg-light-card dark:bg-dark-card rounded-xl border border-light-border dark:border-dark-border p-5">
            <div className="flex items-center gap-2 mb-4">
              <RiBankLine className="text-indigo-400 text-base" />
              <h2 className="font-heading font-semibold text-gray-900 dark:text-white text-base">Financial Settings</h2>
            </div>

            {/* Live tier preview */}
            {income > 0 && (
              <div className="mb-4 p-3 rounded-xl bg-light-base dark:bg-dark-elevated border border-light-border dark:border-dark-border space-y-2">
                <p className="text-[10px] font-body text-gray-500 font-medium uppercase tracking-wide">Live Tier Preview</p>
                {[
                  { label: "T1 Savings", amount: savings, color: "bg-indigo", textColor: "text-indigo-400", pct: income > 0 ? Math.round(savings/income*100) : 0 },
                  { label: "T2 Emergency", amount: emergency, color: "bg-goal", textColor: "text-goal", pct: income > 0 ? Math.round(emergency/income*100) : 0 },
                  { label: "T3 Spendable", amount: Math.max(0, spendable), color: spendable < 0 ? "bg-danger" : "bg-warning", textColor: spendable < 0 ? "text-danger" : "text-warning", pct: income > 0 ? Math.max(0, Math.round(spendable/income*100)) : 0 },
                ].map(t => (
                  <div key={t.label}>
                    <div className="flex justify-between mb-0.5">
                      <span className={`text-[10px] font-body ${t.textColor}`}>{t.label}</span>
                      <span className="text-[10px] font-mono text-gray-500">{formatINR(t.amount)} ({t.pct}%)</span>
                    </div>
                    <div className="h-1 bg-light-border dark:bg-dark-border rounded-full overflow-hidden">
                      <div className={`h-full ${t.color} rounded-full transition-all`} style={{ width: `${Math.min(100, t.pct)}%` }} />
                    </div>
                  </div>
                ))}
                {spendable < 0 && <p className="text-[10px] font-body text-danger">⚠ Savings exceed income!</p>}
              </div>
            )}

            <div className="space-y-3">
              {[
                { key: "monthlyIncome", label: "Monthly Income" },
                { key: "monthlySavingsTarget", label: "Monthly Savings Target" },
                { key: "emergencyFundTarget", label: "Emergency Fund Contribution" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-xs font-body text-gray-500 mb-1.5">{f.label} (₹)</label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-mono text-sm">₹</span>
                    <input type="number" value={form[f.key] || ""} onChange={e => handleChange(f.key, e.target.value)} className={`${inputClass} pl-8 font-mono`} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Save */}
          <div className="flex items-center gap-3">
            <button onClick={handleSave} className="px-6 py-2.5 rounded-xl text-sm font-body font-semibold bg-gradient-to-r from-indigo to-cyan text-white hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo/25 transition-all">
              Save Changes
            </button>
            {saved && <span className="text-xs font-body text-success animate-pulse">✓ Saved successfully</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
