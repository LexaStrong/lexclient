"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  externalServices: z.array(z.string()).min(1, "Please select at least one integration."),
  apiRequirements: z.string().min(5, "Please describe what data needs to be connected."),
});

type Values = z.infer<typeof schema>;

const integrationOptions = [
  "Payment Gateways (Paystack, Hubtel, Flutterwave, Stripe)",
  "SMS & WhatsApp Messaging (Hubtel SMS, Twilio, WhatsApp Cloud API)",
  "Accounting & Invoicing (QuickBooks, Zoho, Xero)",
  "CRM & Marketing (HubSpot, Mailchimp, Salesforce)",
  "Custom ERP / Legacy Database Sync",
  "Google Workspace / Microsoft 365 Cloud",
];

interface Step3Props {
  onNext?: () => void;
  onPrev?: () => void;
  isLastSubStep?: boolean;
}

export default function Step3F({ onNext, onPrev, isLastSubStep = true }: Step3Props) {
  const { data, updateData, nextStep, prevStep } = useWizard();

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      externalServices: data.externalServices?.length ? data.externalServices : [integrationOptions[0]],
      apiRequirements: data.apiRequirements || "",
    },
  });

  const selectedServices = watch("externalServices") || [];

  const handleToggle = (service: string) => {
    const current = [...selectedServices];
    const index = current.indexOf(service);
    if (index > -1) {
      current.splice(index, 1);
    } else {
      current.push(service);
    }
    setValue("externalServices", current, { shouldValidate: true });
  };

  const onSubmit = (values: Values) => {
    updateData(values);
    if (onNext) {
      onNext();
    } else {
      nextStep();
    }
  };

  const handleBack = () => {
    if (onPrev) {
      onPrev();
    } else {
      prevStep();
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">API & System Integrations</h2>
        <p className="text-neutral-500 mt-2">Connecting your software to payment gateways, WhatsApp, and third-party tools creates seamless operations.</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
        We specialize in West African payment integrations (Mobile Money via Paystack / Hubtel) and automated WhatsApp notification pipelines.
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base font-semibold text-slate-800">Which third-party services do you need to integrate?</Label>
          <div className="space-y-2.5">
            {integrationOptions.map((service) => (
              <div key={service} className="flex items-center space-x-2.5">
                <Checkbox
                  id={`srv-${service}`}
                  checked={selectedServices.includes(service)}
                  onCheckedChange={() => handleToggle(service)}
                />
                <Label htmlFor={`srv-${service}`} className="font-normal text-slate-700 cursor-pointer">
                  {service}
                </Label>
              </div>
            ))}
          </div>
          {errors.externalServices && <p className="text-sm text-red-500">{errors.externalServices.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base font-semibold text-slate-800">
            Describe the workflow or data that needs to be transferred
          </Label>
          <Textarea
            {...register("apiRequirements")}
            placeholder="e.g., When a customer pays via MoMo, send an automated WhatsApp receipt and record the invoice in QuickBooks."
            className="min-h-[110px] text-base p-4 rounded-xl border-slate-200"
          />
          {errors.apiRequirements && <p className="text-sm text-red-500">{errors.apiRequirements.message}</p>}
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="outline" onClick={handleBack} size="lg">Back</Button>
        <Button type="submit" size="lg" className="px-8">
          {isLastSubStep ? "Next Step" : "Continue"}
        </Button>
      </div>
    </form>
  );
}
