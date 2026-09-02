"use client";

import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { CheckCircle2, Loader2, Download, MessageCircle, Copy, Check, ArrowRight, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { generateProjectBriefPdf } from "@/lib/pdf";

export default function Step7Summary() {
  const { data, prevStep, setStep } = useWizard();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [referenceNumber, setReferenceNumber] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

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

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || 'Failed to submit discovery form');
      }

      const ref = result.referenceNumber || `LEX-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      setReferenceNumber(ref);

      // Clear local storage on success
      localStorage.removeItem("lexclient_wizard_data");
      localStorage.removeItem("lexclient_wizard_step");
      
      toast.success("Project discovery submitted successfully!", {
        description: `Your tracking reference is ${ref}.`,
      });

      setIsSuccess(true);
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "There was an issue saving your request. Please try again or reach out on WhatsApp.";
      console.error("Submission error:", error);
      toast.error("Submission Failed", {
        description: message,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyRefNumber = () => {
    if (!referenceNumber) return;
    navigator.clipboard.writeText(referenceNumber);
    setCopied(true);
    toast.info("Reference number copied to clipboard!");
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadPdf = () => {
    try {
      setIsGeneratingPdf(true);
      generateProjectBriefPdf(data, referenceNumber || "LEX-2026-DISCOVERY");
      toast.success("PDF Project Brief downloaded!");
    } catch (err) {
      console.error("PDF generation error:", err);
      toast.error("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "233535548343";
  const whatsappUrl = `https://wa.me/+${whatsappNumber}?text=${encodeURIComponent(
    `Hi Lextech! I just completed the project discovery for ${data.businessName || data.fullName}. My reference number is ${referenceNumber}.`
  )}`;

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center space-y-6 py-6 text-center animate-in zoom-in-95 duration-500">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-emerald-100/80 border-4 border-emerald-200/60 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/10">
          <CheckCircle2 className="w-10 h-10 text-emerald-600" />
        </div>

        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Project Request Received!
          </h2>
          <p className="text-slate-600 mt-2 max-w-md mx-auto text-sm sm:text-base">
            Thank you, <span className="font-semibold text-slate-900">{data.fullName}</span>. We&apos;ve received your requirements and our engineering team is reviewing them.
          </p>
        </div>

        {/* Reference Number Box */}
        <div className="w-full max-w-md bg-slate-900 text-white rounded-2xl p-5 shadow-xl shadow-slate-900/10 space-y-2">
          <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Your Project Reference Number
          </div>
          <div className="flex items-center justify-center gap-3">
            <span className="font-mono text-2xl font-bold tracking-wider text-blue-400">
              {referenceNumber}
            </span>
            <button
              onClick={copyRefNumber}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
              title="Copy Reference Number"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-xs text-slate-400">
            A confirmation email has also been sent to <span className="text-slate-200">{data.email}</span>.
          </p>
        </div>

        {/* Quick Action CTAs: PDF Download & WhatsApp */}
        <div className="w-full max-w-md grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <Button
            onClick={handleDownloadPdf}
            disabled={isGeneratingPdf}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 py-5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
          >
            {isGeneratingPdf ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Download className="w-4 h-4" />
            )}
            Download Brief (PDF)
          </Button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full"
          >
            <Button
              type="button"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white shadow-md shadow-emerald-600/20 py-5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Chat on WhatsApp
            </Button>
          </a>
        </div>

        {/* Next Steps Card */}
        <div className="w-full max-w-md bg-slate-50 border border-slate-200/80 rounded-2xl p-5 text-left space-y-3 text-xs text-slate-600">
          <div className="font-bold text-slate-800 uppercase tracking-wider text-[11px]">
            What happens next?
          </div>
          <div className="space-y-2">
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">1</span>
              <span><strong>Engineering Review:</strong> We analyze your answers against technical feasibility and local Ghanaian context.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">2</span>
              <span><strong>Discovery Follow-up:</strong> We reach out via <strong>{data.preferredContact}</strong> within 1 business day.</span>
            </div>
            <div className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">3</span>
              <span><strong>Custom Scope:</strong> We present a clear milestone plan and transparent budget quotation.</span>
            </div>
          </div>
        </div>

        <Button
          onClick={() => window.location.reload()}
          variant="outline"
          className="mt-4 text-xs font-semibold border-slate-300 text-slate-700 hover:bg-slate-100 rounded-full"
        >
          <RotateCcw className="w-3.5 h-3.5 mr-1.5" /> Start New Discovery Form
        </Button>
      </div>
    );
  }

  // Generate plain English summary
  const renderSummary = () => {
    const activeGoals = Array.isArray(data.goals) && data.goals.length > 0 
      ? data.goals 
      : (data.primaryGoal ? [data.primaryGoal] : []);

    const goalLabels: Record<string, string> = {
      brochure: "a company website & online presence",
      ecommerce: "an e-commerce storefront with automated checkout",
      saas: "a web application / SaaS platform",
      mobile: "a native / cross-platform mobile app",
      internal: "an internal operations management tool",
      integration: "API and payment gateway integrations",
    };

    const formattedGoals = activeGoals.map(g => goalLabels[g] || g).join(", and ");

    const parts = [
      `You plan to build ${formattedGoals || "a digital solution"} for ${data.businessName ? `"${data.businessName}"` : "your business"}, targeting ${data.customerType ? data.customerType.toLowerCase() : "your audience"}.`,
    ];

    if (activeGoals.includes("ecommerce") && data.paymentMethods?.length > 0) {
      parts.push(`You plan to accept ${data.paymentMethods.join(" and ")} and require ${data.needsInventory || "inventory management"}.`);
    }

    if (activeGoals.includes("mobile") && data.mobilePlatform) {
      parts.push(`Your mobile target is ${data.mobilePlatform} with ${data.needsPushNotifications ? data.needsPushNotifications.toLowerCase() : "push notifications"}.`);
    }

    if (data.hasLogo) {
      parts.push(`Your branding preference is ${data.stylePreference || "clean & modern"} with ${data.hasLogo.includes("Yes") ? "an existing logo" : "logo design assistance needed"}.`);
    }
    
    parts.push(`Your target timeline is ${data.dateFlexible ? "flexible" : (data.targetDate || "flexible")}, with an approximate investment band of ${data.budgetBand || "to be discussed"}.`);

    return parts.join(" ");
  };

  const activeGoals = Array.isArray(data.goals) && data.goals.length > 0 
    ? data.goals 
    : (data.primaryGoal ? [data.primaryGoal] : []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Summary and Confirmation</h2>
        <p className="text-slate-500 mt-2">Please review your project discovery summary before submitting.</p>
      </div>

      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 text-slate-700 leading-relaxed space-y-3">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Executive Summary</div>
        <p className="text-sm font-medium text-slate-800">{renderSummary()}</p>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between items-center py-3 border-b border-slate-100">
          <div>
            <span className="font-semibold block text-slate-900">1. About Your Business</span>
            <span className="text-slate-500 truncate max-w-xs block text-xs mt-0.5">{data.businessDescription || "No description"}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(1)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 text-xs font-semibold">Edit</Button>
        </div>
        
        <div className="flex justify-between items-center py-3 border-b border-slate-100">
          <div>
            <span className="font-semibold block text-slate-900">2. Project Objectives ({activeGoals.length})</span>
            <div className="flex flex-wrap gap-1.5 mt-1">
              {activeGoals.map(g => (
                <span key={g} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold capitalize border border-slate-200">
                  {g === "brochure" ? "Website" : g === "ecommerce" ? "E-commerce" : g === "saas" ? "Web App" : g === "mobile" ? "Mobile App" : g === "internal" ? "Internal Tool" : "Integrations"}
                </span>
              ))}
            </div>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(2)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 text-xs font-semibold">Edit</Button>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-slate-100">
          <div>
            <span className="font-semibold block text-slate-900">3. Technical Requirements</span>
            <span className="text-slate-500 text-xs mt-0.5">Specifications for {activeGoals.length} selected objective{activeGoals.length > 1 ? "s" : ""}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(3)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 text-xs font-semibold">Edit</Button>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-slate-100">
          <div>
            <span className="font-semibold block text-slate-900">4. Branding & Style</span>
            <span className="text-slate-500 text-xs mt-0.5">
              Style: {data.stylePreference || "Modern"} | Color: {data.primaryColor || "#000000"}{data.logoFileName ? ` | Logo: ${data.logoFileName}` : ""}
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(4)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 text-xs font-semibold">Edit</Button>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-slate-100">
          <div>
            <span className="font-semibold block text-slate-900">5. Timeline & Budget</span>
            <span className="text-slate-500 text-xs mt-0.5">Budget: {data.budgetBand || "Guidance needed"}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(5)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 text-xs font-semibold">Edit</Button>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-slate-100">
          <div>
            <span className="font-semibold block text-slate-900">6. Contact Information</span>
            <span className="text-slate-500 text-xs mt-0.5">{data.fullName} ({data.email}) · {data.phone}</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setStep(6)} className="text-blue-600 hover:text-blue-800 hover:bg-blue-50 text-xs font-semibold">Edit</Button>
        </div>
      </div>

      <div className="flex justify-between pt-6 border-t border-slate-200">
        <Button type="button" variant="outline" onClick={prevStep} size="lg" disabled={isSubmitting} className="rounded-xl">
          Back
        </Button>
        <Button onClick={handleSubmit} size="lg" className="px-8 bg-slate-900 hover:bg-slate-800 text-white rounded-xl shadow-lg shadow-slate-900/20 flex items-center gap-2" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              Submit Request
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

