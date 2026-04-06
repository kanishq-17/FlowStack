import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import StepPersonal from "./components/StepPersonal";
import StepProfession from "./components/StepProfession";
import StepSavings from "./components/StepSavings";
import StepGoals from "./components/StepGoals";
import { RiArrowLeftLine, RiArrowRightLine, RiRocketLine } from "react-icons/ri";

const TOTAL_STEPS = 4;
const stepLabels = ["Personal", "Profession", "Savings", "Goals"];

export default function Onboarding() {
  const { setUser, setIsOnboarded } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "", age: "", email: "", password: "",
    professionPrimary: "", professionSecondary: "",
    monthlyIncome: "", monthlySavingsTarget: "", emergencyFundTarget: "",
    goalItem: "", goalCost: "", goalDeadline: "", goalPriority: 1, interests: [],
  });

  function handleChange(key, value) { setFormData(p => ({ ...p, [key]: value })); }

  function handleFinish() {
    const user = {
      name: formData.name,
      age: Number(formData.age),
      email: formData.email,
      profession: { primary: formData.professionPrimary, secondary: formData.professionSecondary },
      monthlyIncome: Number(formData.monthlyIncome),
      monthlySavingsTarget: Number(formData.monthlySavingsTarget),
      emergencyFundTarget: Number(formData.emergencyFundTarget),
      goalItem: formData.goalItem,
      goalCost: Number(formData.goalCost),
      goalDeadline: formData.goalDeadline,
      goalPriority: formData.goalPriority,
      interests: formData.interests,
    };
    setUser(user);
    setIsOnboarded(true);
    navigate("/dashboard");
  }

  const progressPct = ((step - 1) / (TOTAL_STEPS - 1)) * 100;
  const stepComponents = {
    1: <StepPersonal data={formData} onChange={handleChange} />,
    2: <StepProfession data={formData} onChange={handleChange} />,
    3: <StepSavings data={formData} onChange={handleChange} />,
    4: <StepGoals data={formData} onChange={handleChange} />,
  };

  return (
    <div className="min-h-screen bg-dark-base flex flex-col items-center justify-start py-10 px-4">
      {/* Background orb */}
      <div className="fixed top-[-10%] right-[-5%] w-[400px] h-[400px] rounded-full bg-indigo/10 blur-[120px] pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo to-cyan flex items-center justify-center">
            <span className="text-white text-xs font-heading font-bold">F</span>
          </div>
          <span className="font-heading font-bold text-white text-lg">FlowStack</span>
        </div>

        {/* Step indicator */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3 overflow-x-auto pb-1">
            {stepLabels.map((label, i) => {
              const sNum = i + 1;
              const isActive = sNum === step;
              const isDone = sNum < step;
              return (
                <div key={label} className={`flex items-center gap-1.5 shrink-0 text-xs font-body transition-all ${isActive ? "text-white" : isDone ? "text-indigo-400" : "text-gray-600"}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold border transition-all ${isDone ? "bg-indigo border-indigo text-white" : isActive ? "border-indigo text-indigo-400" : "border-dark-border text-gray-600"}`}>
                    {isDone ? "✓" : sNum}
                  </span>
                  <span>{label}</span>
                </div>
              );
            })}
          </div>
          <div className="h-1 w-full bg-dark-border rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-indigo to-cyan rounded-full transition-all duration-500" style={{ width: `${progressPct}%` }} />
          </div>
        </div>

        {/* Card — fixed height with scroll */}
        <div className="bg-dark-surface rounded-2xl border border-dark-border shadow-2xl shadow-black/50">
          <div className="p-6 overflow-y-auto max-h-[65vh]">
            {stepComponents[step]}
          </div>

          {/* Navigation — sticky at bottom of card */}
          <div className="flex items-center justify-between px-6 py-4 border-t border-dark-border">
            <button
              onClick={() => setStep(s => Math.max(1, s - 1))}
              disabled={step === 1}
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-body font-medium text-gray-400 border border-dark-border hover:border-gray-500 hover:text-white transition-all disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <RiArrowLeftLine /> Back
            </button>

            {step < TOTAL_STEPS ? (
              <button
                onClick={() => setStep(s => s + 1)}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-body font-semibold bg-gradient-to-r from-indigo to-cyan text-white hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo/25 transition-all"
              >
                Next <RiArrowRightLine />
              </button>
            ) : (
              <button
                onClick={handleFinish}
                className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-body font-semibold bg-gradient-to-r from-indigo to-cyan text-white hover:scale-[1.02] hover:shadow-lg hover:shadow-indigo/25 transition-all"
              >
                Launch <RiRocketLine />
              </button>
            )}
          </div>
        </div>

        <p className="text-center text-xs font-body text-gray-600 mt-4">
          Just want to explore?{" "}
          <button onClick={() => navigate("/dashboard")} className="text-indigo-400 hover:text-indigo transition-colors">
            Try Demo Mode →
          </button>
        </p>
      </div>
    </div>
  );
}
