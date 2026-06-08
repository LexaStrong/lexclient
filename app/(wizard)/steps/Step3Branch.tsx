"use client";

import { useWizard } from "@/components/wizard/WizardContext";
import Step3A from "./Step3A";
import Step3B from "./Step3B";
import Step3C from "./Step3C";
import Step3D from "./Step3D";

export default function Step3Branch() {
  const { data } = useWizard();

  switch (data.primaryGoal) {
    case "brochure":
      return <Step3A />;
    case "ecommerce":
      return <Step3B />;
    case "saas":
      return <Step3C />;
    case "internal":
      return <Step3D />;
    default:
      return null;
  }
}
