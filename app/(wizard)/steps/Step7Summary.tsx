"use client";

import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

export default function Step7Summary() {
  const { data, prevStep, setStep } = useWizard();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/submissions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error('Failed to submit');
      }

      // Clear local storage on success
      localStorage.removeItem("lexclient_wizard_data");
      localStorage.removeItem("lexclient_wizard_step");
      
      setIsSuccess(true);
    } catch (error) {
      console.error("Submission error:", error);
      alert("There was an error submitting your request. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center space-y-6 py-12 text-center animate-in zoom-in duration-500">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
          <CheckCircle2 className="w-10 h-10 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold tracking-tight text-neutral-900">Project Request Received!</h2>
        <div className="text-neutral-500 max-w-md space-y-2">
          <p>Thank you, {data.fullName}. We've received your details.</p>
          <p>Your reference number is <strong>LEX-2026-001</strong> (Simulated).</p>
          <p>We'll follow up via {data.preferredContact} within 1 business day.</p>
        </div>
        <Button onClick={() => window.location.reload()} variant="outline" className="mt-8">
          Start New Request
        </Button>
      </div>
    );
  }

  // Generate plain English summary
  const renderSummary = () => {
    let projectTypeStr = "";
    if (data.primaryGoal === "brochure") projectTypeStr = "brochure website to get found online";
    if (data.primaryGoal === "ecommerce") projectTypeStr = "ecommerce store selling products or services";
    if (data.primaryGoal === "saas") projectTypeStr = "digital product or SaaS application";
    if (data.primaryGoal === "internal") projectTypeStr = "internal tool to automate operations";

    const parts = [
      `You're building a ${projectTypeStr} for your business, ${data.businessName || "which helps " + data.customerType.toLowerCase()}.`,
    ];

    if (data.primaryGoal === "ecommerce") {
      parts.push(`You'll accept ${data.paymentMethods.join(" and ")}, need ${data.needsInventory.includes("Yes") ? "inventory tracking" : "no complex inventory"}, and have ${data.productCount.toLowerCase()}.`);
    }

    parts.push(`You have a ${data.hasLogo.includes("Yes") ? "logo ready" : "need for a logo"} and prefer a ${data.stylePreference} design style.`);
    
    parts.push(`Your target is to launch by ${data.dateFlexible ? "a flexible date" : data.targetDate}. Your budget is in the ${data.budgetBand} range.`);

    return parts.join(" ");
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Summary and Confirmation</h2>
        <p className="text-neutral-500 mt-2">Please review your selections before submitting.</p>
      </div>

      <div className="bg-neutral-50 border border-neutral-200 rounded-xl p-6 text-neutral-800 leading-relaxed space-y-4">
        <p className="font-medium">{renderSummary()}</p>
      </div>

      <div className="space-y-4 text-sm">
        <div className="flex justify-between items-center py-3 border-b border-neutral-100">
          <div>
            <span className="font-semibold block text-neutral-900">1. About Your Business</span>
            <span className="text-neutral-500 truncate max-w-xs block">{data.businessDescription}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(1)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50">Edit</Button>
        </div>
        
        <div className="flex justify-between items-center py-3 border-b border-neutral-100">
          <div>
            <span className="font-semibold block text-neutral-900">2. Primary Goal</span>
            <span className="text-neutral-500">{data.primaryGoal}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(2)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50">Edit</Button>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-neutral-100">
          <div>
            <span className="font-semibold block text-neutral-900">3. Project Details</span>
            <span className="text-neutral-500">Requirements for {data.primaryGoal}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(3)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50">Edit</Button>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-neutral-100">
          <div>
            <span className="font-semibold block text-neutral-900">4. Branding</span>
            <span className="text-neutral-500">Style: {data.stylePreference} | Color: {data.primaryColor}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(4)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50">Edit</Button>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-neutral-100">
          <div>
            <span className="font-semibold block text-neutral-900">5. Constraints</span>
            <span className="text-neutral-500">Budget: {data.budgetBand}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(5)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50">Edit</Button>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-neutral-100">
          <div>
            <span className="font-semibold block text-neutral-900">6. Contact</span>
            <span className="text-neutral-500">{data.fullName} ({data.email})</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(6)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50">Edit</Button>
        </div>
      </div>

      <div className="flex justify-between pt-6 border-t border-neutral-200">
        <Button type="button" variant="outline" onClick={prevStep} size="lg" disabled={isSubmitting}>
          Back
        </Button>
        <Button onClick={handleSubmit} size="lg" className="px-8 bg-neutral-900 text-white" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            "Submit Request"
          )}
        </Button>
      </div>
    </div>
  );
}
