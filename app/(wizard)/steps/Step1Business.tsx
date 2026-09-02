"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { OptionCard } from "@/components/wizard/OptionCard";

const step1Schema = z.object({
  businessDescription: z.string().min(5, "Please tell us a little bit about your business."),
  customerType: z.string().min(1, "Please select who your customers are."),
  discoveryChannels: z.array(z.string()).min(1, "Please select at least one way customers find you."),
});

type Step1Values = z.infer<typeof step1Schema>;

const discoveryOptions = [
  "Word of mouth",
  "Social media",
  "Existing website",
  "Google search",
  "Nowhere yet",
];

export default function Step1Business() {
  const { data, updateData, nextStep } = useWizard();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<Step1Values>({
    resolver: zodResolver(step1Schema),
    defaultValues: {
      businessDescription: data.businessDescription,
      customerType: data.customerType || "",
      discoveryChannels: data.discoveryChannels,
    },
  });

  const onSubmit = (values: Step1Values) => {
    updateData(values);
    nextStep();
  };

  const selectedChannels = watch("discoveryChannels");
  const businessDesc = watch("businessDescription");
  const customerType = watch("customerType");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">About Your Business</h2>
        <p className="text-slate-500 mt-2">Before we talk about what to build, tell us a little about you.</p>
      </div>

      <div className="space-y-8">
        {/* Business Description */}
        <div className="space-y-3">
          <Label htmlFor="businessDescription" className="text-base font-semibold text-slate-800">
            What does your business do?
          </Label>
          <p className="text-sm text-slate-500">Keep it brief (a short summary is perfect)</p>
          <Textarea
            id="businessDescription"
            placeholder="e.g., We sell handmade furniture to local customers..."
            className="min-h-[100px] text-base p-4 rounded-xl border-slate-200 focus:border-blue-400 focus:ring-blue-400"
            value={businessDesc}
            onChange={(e) => setValue("businessDescription", e.target.value)}
          />
          {errors.businessDescription && (
            <p className="text-sm text-red-500">{errors.businessDescription.message}</p>
          )}
        </div>

        {/* Customer Type */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-slate-800">Who are your customers?</Label>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {["Individuals", "Other businesses", "Both"].map((option) => (
              <OptionCard
                key={option}
                id={`customerType-${option}`}
                value={option}
                label={option}
                type="radio"
                checked={customerType === option}
                onSelect={(val) => setValue("customerType", val)}
              />
            ))}
          </div>
          {errors.customerType && (
            <p className="text-sm text-red-500">{errors.customerType.message}</p>
          )}
        </div>

        {/* Discovery Channels */}
        <div className="space-y-3">
          <Label className="text-base font-semibold text-slate-800">How do customers find you now?</Label>
          <p className="text-sm text-slate-500">Select all that apply</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {discoveryOptions.map((option) => (
              <OptionCard
                key={option}
                id={`discovery-${option}`}
                value={option}
                label={option}
                type="checkbox"
                checked={selectedChannels?.includes(option)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setValue("discoveryChannels", [...(selectedChannels || []), option]);
                  } else {
                    setValue(
                      "discoveryChannels",
                      selectedChannels?.filter((v) => v !== option) || []
                    );
                  }
                }}
              />
            ))}
          </div>
          {errors.discoveryChannels && (
            <p className="text-sm text-red-500">{errors.discoveryChannels.message}</p>
          )}
        </div>
      </div>

      <div className="flex justify-end pt-6">
        <Button type="submit" size="lg" className="px-8 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg shadow-blue-600/25">
          Next Step
        </Button>
      </div>
    </form>
  );
}
