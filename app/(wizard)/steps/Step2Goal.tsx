"use client";

import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { PrimaryGoal } from "@/types/submission";
import { Globe, ShoppingCart, Smartphone, Blocks, LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const goals: { id: PrimaryGoal; label: string; description: string; icon: LucideIcon }[] = [
  {
    id: "brochure",
    label: "Get found online",
    description: "You need a professional presence so people can find you, understand what you do, and contact you.",
    icon: Globe,
  },
  {
    id: "ecommerce",
    label: "Sell products or services",
    description: "You want customers to browse, pay, and receive orders without having to call you.",
    icon: ShoppingCart,
  },
  {
    id: "saas",
    label: "Run a digital product",
    description: "You're building something users log into, pay for, and use regularly.",
    icon: Smartphone,
  },
  {
    id: "internal",
    label: "Automate or manage something",
    description: "You need a system to manage your team, clients, inventory, or operations internally.",
    icon: Blocks,
  },
];

export default function Step2Goal() {
  const { data, updateData, nextStep, prevStep } = useWizard();

  const handleSelect = (goal: PrimaryGoal) => {
    updateData({ primaryGoal: goal });
  };

  const onNext = () => {
    if (data.primaryGoal) {
      nextStep();
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">What&apos;s the Goal?</h2>
        <p className="text-neutral-500 mt-2">What do you want this project to help you achieve? Pick the one that fits best.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((goal) => (
          <div
            key={goal.id}
            onClick={() => handleSelect(goal.id)}
            className={cn(
              "cursor-pointer rounded-xl border-2 p-6 transition-all hover:border-neutral-400 focus:outline-none flex flex-col items-start space-y-3",
              data.primaryGoal === goal.id ? "border-neutral-900 bg-neutral-50 shadow-sm" : "border-neutral-200"
            )}
            role="radio"
            aria-checked={data.primaryGoal === goal.id}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleSelect(goal.id);
              }
            }}
          >
            <div className={cn(
              "p-3 rounded-lg",
              data.primaryGoal === goal.id ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-600"
            )}>
              <goal.icon className="w-6 h-6" />
            </div>
            <h3 className="font-semibold text-lg">{goal.label}</h3>
            <p className="text-sm text-neutral-500 leading-relaxed">{goal.description}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="outline" onClick={prevStep} size="lg">
          Back
        </Button>
        <Button onClick={onNext} size="lg" disabled={!data.primaryGoal} className="px-8">
          Next Step
        </Button>
      </div>
    </div>
  );
}
