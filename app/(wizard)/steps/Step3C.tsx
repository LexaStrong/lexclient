"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  userAccounts: z.string().min(1, "Please select user account type."),
  paymentModel: z.string().min(1, "Please select a payment model."),
  coreAction: z.string().min(5, "Please describe the core action users take."),
  needsAdmin: z.string().min(1, "Please tell us if you need an admin dashboard."),
  platform: z.string().min(1, "Please select where this will be used."),
});

type Values = z.infer<typeof schema>;

interface Step3Props {
  onNext?: () => void;
  onPrev?: () => void;
  isLastSubStep?: boolean;
}

export default function Step3C({ onNext, onPrev, isLastSubStep = true }: Step3Props) {
  const { data, updateData, nextStep, prevStep } = useWizard();

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      userAccounts: data.userAccounts,
      paymentModel: data.paymentModel,
      coreAction: data.coreAction,
      needsAdmin: data.needsAdmin,
      platform: data.platform,
    },
  });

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
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Run a Digital Product</h2>
        <p className="text-neutral-500 mt-2">Building a product people log into is a serious undertaking. Let&apos;s scope it clearly.</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
        The single most important question for a digital product is: what does a user actually do inside it? Everything else (logins, payments, dashboards) depends on this core action. The clearer your answer, the more accurate our estimate.
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base">Do users need accounts?</Label>
          <RadioGroup defaultValue={data.userAccounts} onValueChange={(val) => setValue("userAccounts", val)}>
            {["Yes (one type of user)", "Yes (multiple user types)", "No (open access)"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`users-${opt}`} />
                <Label htmlFor={`users-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.userAccounts && <p className="text-sm text-red-500">{errors.userAccounts.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Is there a payment model?</Label>
          <RadioGroup defaultValue={data.paymentModel} onValueChange={(val) => setValue("paymentModel", val)}>
            {["One-time purchase", "Monthly or annual subscription", "Free", "Not yet decided"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`payment-${opt}`} />
                <Label htmlFor={`payment-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.paymentModel && <p className="text-sm text-red-500">{errors.paymentModel.message}</p>}
        </div>

        <div className="space-y-3">
          <Label htmlFor="coreAction" className="text-base">What is the core action a user takes inside the product?</Label>
          <p className="text-sm text-neutral-500">Describe the main thing users do (e.g., &quot;upload a document and receive a summary&quot;, &quot;book appointments and manage their calendar&quot;)</p>
          <Textarea id="coreAction" className="min-h-[100px]" {...register("coreAction")} />
          {errors.coreAction && <p className="text-sm text-red-500">{errors.coreAction.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Do you need an admin dashboard to manage users and data?</Label>
          <RadioGroup defaultValue={data.needsAdmin} onValueChange={(val) => setValue("needsAdmin", val)}>
            {["Yes", "No", "Not sure"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`admin-${opt}`} />
                <Label htmlFor={`admin-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.needsAdmin && <p className="text-sm text-red-500">{errors.needsAdmin.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Where will this be used?</Label>
          <RadioGroup defaultValue={data.platform} onValueChange={(val) => setValue("platform", val)}>
            {["Web browser only", "Mobile app only", "Both web and mobile"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`platform-${opt}`} />
                <Label htmlFor={`platform-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.platform && <p className="text-sm text-red-500">{errors.platform.message}</p>}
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
