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

  return (
    <div className="w-full space-y-6">
      <div className="text-center mb-8">
        <div className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold tracking-wide uppercase mb-3">
          Lextech Solutions
        </div>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 font-heading">
          Project Discovery
        </h1>
        <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
          Let's shape your vision. Answer a few questions to help us understand your needs before our first conversation.
        </p>
      </div>

      <div className="space-y-2 max-w-md mx-auto mb-8">
        <div className="flex justify-between text-sm font-semibold text-slate-500 uppercase tracking-wider">
          <span>Step {currentStep}</span>
          <span>{Math.round((currentStep / totalSteps) * 100)}%</span>
        </div>
        <Progress value={(currentStep / totalSteps) * 100} className="h-2.5 rounded-full bg-slate-200" />
      </div>

      <Card className="p-6 md:p-10 shadow-2xl shadow-blue-900/5 border-white/60 bg-white/80 backdrop-blur-xl rounded-3xl relative overflow-hidden">
        {/* Subtle inner highlight */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-transparent pointer-events-none" />
        
        <div className="relative z-10">
          {renderStep()}
        </div>
      </Card>
    </div>
  );
}
