"use client";

import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { PrimaryGoal } from "@/types/submission";
import { 
  Globe, 
  ShoppingCart, 
  LayoutDashboard, 
  Smartphone, 
  Blocks, 
  Plug, 
  Check, 
  LucideIcon 
} from "lucide-react";
import { cn } from "@/lib/utils";

interface GoalOption {
  id: PrimaryGoal;
  label: string;
  tag: string;
  description: string;
  icon: LucideIcon;
}

const goals: GoalOption[] = [
  {
    id: "brochure",
    label: "Company Website & Online Presence",
    tag: "Visibility & SEO",
    description: "A high-performance company landing page, portfolio, or blog to build credibility and get found online.",
    icon: Globe,
  },
  {
    id: "ecommerce",
    label: "E-commerce Store & Payments",
    tag: "Sales & Cart",
    description: "An online store with product catalog, cart, and Mobile Money (MTN / Telecel) + card checkout.",
    icon: ShoppingCart,
  },
  {
    id: "saas",
    label: "Web App & SaaS Platform",
    tag: "Multi-User Platform",
    description: "A custom web software application with user accounts, interactive client dashboards, and recurring plans.",
    icon: LayoutDashboard,
  },
  {
    id: "mobile",
    label: "Mobile Application (iOS & Android)",
    tag: "App Store & Play Store",
    description: "A native or cross-platform mobile app for your customers or field staff with push notifications.",
    icon: Smartphone,
  },
  {
    id: "internal",
    label: "Internal Business Tool & Workflow CRM",
    tag: "Operations & Efficiency",
    description: "Custom management systems, inventory tracking, and workflow automation to replace messy spreadsheets.",
    icon: Blocks,
  },
  {
    id: "integration",
    label: "API Integrations & Automation",
    tag: "Payment & API Pipelines",
    description: "Connect payment gateways (Paystack / Hubtel), WhatsApp bots, accounting tools, and external services.",
    icon: Plug,
  },
];

export default function Step2Goal() {
  const { data, updateData, nextStep, prevStep } = useWizard();

  // Selected goals array (support backward compat with primaryGoal)
  const selectedGoals: PrimaryGoal[] = Array.isArray(data.goals) && data.goals.length > 0
    ? data.goals
    : (data.primaryGoal ? [data.primaryGoal as PrimaryGoal] : []);

  const handleToggle = (goalId: PrimaryGoal) => {
    let updated: PrimaryGoal[];
    if (selectedGoals.includes(goalId)) {
      updated = selectedGoals.filter((g) => g !== goalId);
    } else {
      updated = [...selectedGoals, goalId];
    }
    updateData({
      goals: updated,
      primaryGoal: updated[0] || "",
    });
  };

  const onNext = () => {
    if (selectedGoals.length > 0) {
      nextStep();
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">What are your project goals?</h2>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
            {selectedGoals.length} selected
          </span>
        </div>
        <p className="text-slate-500 mt-2">
          Select one or more objectives that fit your vision. We will tailor the technical scope for each selection.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {goals.map((goal) => {
          const isSelected = selectedGoals.includes(goal.id);
          return (
            <div
              key={goal.id}
              onClick={() => handleToggle(goal.id)}
              className={cn(
                "relative cursor-pointer rounded-2xl border-2 p-5 transition-all focus:outline-none flex flex-col justify-between space-y-3 group",
                isSelected
                  ? "border-slate-900 bg-slate-900/[0.03] shadow-md shadow-slate-900/5 ring-1 ring-slate-900"
                  : "border-slate-200/90 bg-white hover:border-slate-400 hover:shadow-xs"
              )}
              role="checkbox"
              aria-checked={isSelected}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleToggle(goal.id);
                }
              }}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      "p-3 rounded-xl transition-colors",
                      isSelected ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 group-hover:bg-slate-200/70"
                    )}
                  >
                    <goal.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">
                      {goal.tag}
                    </span>
                    <h3 className="font-bold text-base text-slate-900 leading-snug">
                      {goal.label}
                    </h3>
                  </div>
                </div>

                <div
                  className={cn(
                    "w-5 h-5 rounded-md border flex items-center justify-center transition-all shrink-0 mt-1",
                    isSelected
                      ? "bg-slate-900 border-slate-900 text-white"
                      : "border-slate-300 bg-white group-hover:border-slate-400"
                  )}
                >
                  {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                </div>
              </div>

              <p className="text-xs text-slate-600 leading-relaxed pt-1">
                {goal.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between items-center pt-4">
        <Button type="button" variant="outline" onClick={prevStep} size="lg" className="rounded-xl px-6">
          Back
        </Button>
        <Button 
          onClick={onNext} 
          size="lg" 
          disabled={selectedGoals.length === 0} 
          className="rounded-xl px-8 bg-slate-900 hover:bg-slate-800 text-white font-semibold"
        >
          Continue to Technical Scope ({selectedGoals.length})
        </Button>
      </div>
    </div>
  );
}
