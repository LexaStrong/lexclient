"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { WizardData, initialWizardData } from "@/types/submission";

interface WizardContextType {
  data: WizardData;
  updateData: (fields: Partial<WizardData>) => void;
  currentStep: number;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  totalSteps: number;
}

const WizardContext = createContext<WizardContextType | undefined>(undefined);

export function WizardProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<WizardData>(initialWizardData);
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);
  const totalSteps = 7;

  // Load from localStorage on mount
  useEffect(() => {
    queueMicrotask(() => {
      const savedData = localStorage.getItem("lexclient_wizard_data");
      const savedStep = localStorage.getItem("lexclient_wizard_step");
      if (savedData) {
        try {
          setData(JSON.parse(savedData));
        } catch (e) {
          console.error("Failed to parse wizard data", e);
        }
      }
      if (savedStep) {
        setCurrentStep(parseInt(savedStep, 10));
      }
      setIsLoaded(true);
    });
  }, []);

  // Save to localStorage when data or step changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("lexclient_wizard_data", JSON.stringify(data));
      localStorage.setItem("lexclient_wizard_step", currentStep.toString());
    }
  }, [data, currentStep, isLoaded]);

  const updateData = (fields: Partial<WizardData>) => {
    setData((prev) => ({ ...prev, ...fields }));
  };

  const nextStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const setStep = (step: number) => {
    setCurrentStep(Math.max(1, Math.min(step, totalSteps)));
  };

  if (!isLoaded) return null; // Avoid hydration mismatch


  return (
    <WizardContext.Provider
      value={{
        data,
        updateData,
        currentStep,
        nextStep,
        prevStep,
        setStep,
        totalSteps,
      }}
    >
      {children}
    </WizardContext.Provider>
  );
}

export function useWizard() {
  const context = useContext(WizardContext);
  if (context === undefined) {
    throw new Error("useWizard must be used within a WizardProvider");
  }
  return context;
}
