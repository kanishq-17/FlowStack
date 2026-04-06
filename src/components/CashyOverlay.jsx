import { useEffect, useRef } from "react";
import { useCashy } from "../context/CashyContext";
import { RiRobot2Line, RiArrowRightLine, RiCloseLine, RiSkipForwardLine } from "react-icons/ri";

export default function CashyOverlay() {
  const { activeTour, currentStep, totalSteps, nextStep, trySkip, skipWarned, isAnimating } = useCashy();
  const boxRef = useRef(null);

  useEffect(() => {
    if (!activeTour || !currentStep) return;

    // Try to scroll target into view and highlight it
    const el = document.querySelector(`[data-cashy="${currentStep.target}"]`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [currentStep, activeTour]);

  if (!activeTour || !currentStep) return null;

  const stepNum = activeTour.stepIndex + 1;
  const isLast = stepNum === totalSteps;

  return (
    <>
      {/* Dim overlay */}
      <div className="fixed inset-0 z-40 bg-black/50 pointer-events-none" />

      {/* Highlight box around target */}
      <TargetHighlight target={currentStep.target} />

      {/* Cashy card — bottom center */}
      <div
        ref={boxRef}
        className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-sm mx-4 transition-all duration-300 ${
          isAnimating ? "opacity-0 translate-y-4" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="bg-dark-surface border border-indigo/30 rounded-2xl shadow-2xl shadow-indigo/20 p-5 mx-4">
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo to-cyan flex items-center justify-center shadow-lg shadow-indigo/30 shrink-0">
              <RiRobot2Line className="text-white text-lg" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-body text-indigo-400 font-medium">Cashy</p>
              <h3 className="font-heading font-semibold text-white text-sm leading-tight">
                {currentStep.title}
              </h3>
            </div>
            <span className="text-xs font-mono text-gray-500 shrink-0">{stepNum}/{totalSteps}</span>
          </div>

          {/* Step dots */}
          <div className="flex gap-1 mb-3">
            {Array.from({ length: totalSteps }).map((_, i) => (
              <div
                key={i}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i < stepNum ? "bg-indigo flex-1" : i === stepNum - 1 ? "bg-cyan flex-1" : "bg-dark-border flex-[0.5]"
                }`}
              />
            ))}
          </div>

          {/* Skip warning message — shows after clicking skip once */}
          {skipWarned && (
            <div className="mb-3 px-3 py-2 bg-warning/10 border border-warning/20 rounded-lg">
              <p className="text-xs font-body text-warning">
                Hey, we knew you'd try that! The skip button is gone now. Stick with Cashy — it only takes a minute. 😄
              </p>
            </div>
          )}

          {/* Body text */}
          <p className="text-sm font-body text-gray-300 leading-relaxed mb-4">
            {currentStep.text}
          </p>

          {/* Actions */}
          <div className="flex items-center justify-between">
            {/* Skip — only show if not warned yet */}
            {!skipWarned ? (
              <button
                onClick={trySkip}
                className="flex items-center gap-1.5 text-xs font-body text-gray-500 hover:text-gray-300 transition-colors"
              >
                <RiSkipForwardLine className="text-sm" />
                Skip tour
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={nextStep}
              className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-indigo to-cyan text-white text-sm font-body font-semibold hover:scale-[1.03] hover:shadow-lg hover:shadow-indigo/30 transition-all"
            >
              {isLast ? "Got it!" : "Next"}
              <RiArrowRightLine className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

// Highlights the target element with a glowing border
function TargetHighlight({ target }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = document.querySelector(`[data-cashy="${target}"]`);
    if (!el || !ref.current) return;

    const updatePos = () => {
      const rect = el.getBoundingClientRect();
      const box = ref.current;
      if (!box) return;
      box.style.top = `${rect.top - 6}px`;
      box.style.left = `${rect.left - 6}px`;
      box.style.width = `${rect.width + 12}px`;
      box.style.height = `${rect.height + 12}px`;
      box.style.opacity = "1";
    };

    updatePos();
    window.addEventListener("scroll", updatePos, true);
    window.addEventListener("resize", updatePos);
    return () => {
      window.removeEventListener("scroll", updatePos, true);
      window.removeEventListener("resize", updatePos);
    };
  }, [target]);

  return (
    <div
      ref={ref}
      className="fixed z-45 pointer-events-none opacity-0 transition-all duration-300"
      style={{ borderRadius: "14px", boxShadow: "0 0 0 3px #6366f1, 0 0 20px rgba(99,102,241,0.4)" }}
    />
  );
}
