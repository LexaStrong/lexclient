"use client";

import { useState } from "react";
import { useWizard } from "@/components/wizard/WizardContext";
import { PrimaryGoal } from "@/types/submission";
import Step3A from "./Step3A";
import Step3B from "./Step3B";
import Step3C from "./Step3C";
import Step3D from "./Step3D";
import Step3E from "./Step3E";
import Step3F from "./Step3F";
import { Globe, ShoppingCart, LayoutDashboard, Smartphone, Blocks, Plug, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const goalMetadata: Record<PrimaryGoal, { label: string; icon: LucideIcon }> = {
  brochure: { label: "Website", icon: Globe },
  ecommerce: { label: "E-commerce", icon: ShoppingCart },
  saas: { label: "Web App", icon: LayoutDashboard },
  mobile: { label: "Mobile App", icon: Smartphone },
  internal: { label: "Internal Tool", icon: Blocks },
  integration: { label: "Integrations", icon: Plug },
};

export default function Step3Branch() {
  const { data, nextStep, prevStep } = useWizard();
  const [activeGoalIndex, setActiveGoalIndex] = useState(0);

  // Normalize goals array
  const activeGoals: PrimaryGoal[] = Array.isArray(data.goals) && data.goals.length > 0
    ? data.goals
    : (data.primaryGoal ? [data.primaryGoal as PrimaryGoal] : ["brochure"]);

  const currentGoal = activeGoals[activeGoalIndex] || activeGoals[0] || "brochure";
  const isLastSubStep = activeGoalIndex === activeGoals.length - 1;

  const handleSubNext = () => {
    if (activeGoalIndex < activeGoals.length - 1) {
      setActiveGoalIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      nextStep();
    }
  };

  const handleSubPrev = () => {
    if (activeGoalIndex > 0) {
      setActiveGoalIndex((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      prevStep();
    }
  };

  const renderCurrentComponent = () => {
    const props = {
      onNext: handleSubNext,
      onPrev: handleSubPrev,
      isLastSubStep,
    };

    switch (currentGoal) {
      case "brochure":
        return <Step3A {...props} />;
      case "ecommerce":
        return <Step3B {...props} />;
      case "saas":
        return <Step3C {...props} />;
      case "mobile":
        return <Step3E {...props} />;
      case "internal":
        return <Step3D {...props} />;
      case "integration":
        return <Step3F {...props} />;
      default:
        return <Step3A {...props} />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Multi-goal indicator if more than 1 goal is selected */}
      {activeGoals.length > 1 && (
        <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-3.5 mb-6 shadow-xs">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
              Technical Scope ({activeGoalIndex + 1} of {activeGoals.length})
            </span>
            <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
              {goalMetadata[currentGoal]?.label}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
            {activeGoals.map((goal, idx) => {
              const meta = goalMetadata[goal];
              const Icon = meta?.icon || Globe;
              const isActive = idx === activeGoalIndex;
              const isPast = idx < activeGoalIndex;

              return (
                <button
                  key={goal}
                  type="button"
                  onClick={() => setActiveGoalIndex(idx)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all border text-left",
                    isActive
                      ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                      : isPast
                      ? "bg-white text-emerald-700 border-emerald-200 hover:bg-emerald-50/50"
                      : "bg-white text-slate-600 border-slate-200 hover:border-slate-300"
                  )}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{meta?.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {renderCurrentComponent()}
    </div>
  );
}
