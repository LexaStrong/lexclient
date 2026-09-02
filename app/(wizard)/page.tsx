"use client";

import { useWizard } from "@/components/wizard/WizardContext";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import Step1Business from "./steps/Step1Business";
import Step2Goal from "./steps/Step2Goal";
import Step3Branch from "./steps/Step3Branch";
import Step4Branding from "./steps/Step4Branding";
import Step5Constraints from "./steps/Step5Constraints";
import Step6Contact from "./steps/Step6Contact";
import Step7Summary from "./steps/Step7Summary";

export default function WizardPage() {
  const { currentStep, totalSteps } = useWizard();

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1Business />;
      case 2:
        return <Step2Goal />;
      case 3:
        return <Step3Branch />;
      case 4:
        return <Step4Branding />;
      case 5:
        return <Step5Constraints />;
      case 6:
        return <Step6Contact />;
      case 7:
        return <Step7Summary />;
      default:
        return null;
    }
  };

  const stepTitles: Record<number, string> = {
    1: "Business Profile",
    2: "Project Objective",
    3: "Technical Scope",
    4: "Brand & Aesthetic",
    5: "Timeline & Budget",
    6: "Contact Details",
    7: "Review & Submit",
  };

  return (
    <div className="w-full space-y-6">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-slate-900 text-slate-100 text-xs font-semibold tracking-wide uppercase mb-3 shadow-xs">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Lextech Discovery Portal
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900">
          Let&apos;s shape your vision
        </h1>
        <p className="mt-3 text-base sm:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
          Answer a few quick questions to help us engineer the right solution for your business.
        </p>
      </div>

      <div className="space-y-2 max-w-md mx-auto mb-8 bg-white/60 p-4 rounded-2xl border border-slate-200/60 shadow-xs backdrop-blur-xs">
        <div className="flex justify-between items-center text-xs font-semibold text-slate-600">
          <span className="text-slate-900 font-bold">
            Step {currentStep} of {totalSteps}: {stepTitles[currentStep] || ""}
          </span>
          <span className="text-blue-600 font-bold">{Math.round((currentStep / totalSteps) * 100)}%</span>
        </div>
        <Progress value={(currentStep / totalSteps) * 100} className="h-2 rounded-full bg-slate-100" />
      </div>

      <Card className="p-6 md:p-10 shadow-xl shadow-slate-900/5 border-slate-200/80 bg-white/95 backdrop-blur-xl rounded-2xl relative overflow-hidden">
        {/* Subtle top accent border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-indigo-600 to-teal-500" />
        
        <div className="relative z-10">
          {renderStep()}
        </div>
      </Card>
    </div>
  );
}

