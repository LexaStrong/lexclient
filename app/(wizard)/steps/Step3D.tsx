"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Textarea } from "@/components/ui/textarea";

const schema = z.object({
  currentTools: z.array(z.string()).min(1, "Please select at least one tool you currently use."),
  teamSize: z.string().min(1, "Please select your team size."),
  painfulTask: z.string().min(5, "Please describe the most painful manual task."),
  needsIntegration: z.string().min(1, "Please tell us if you need to connect to other software."),
  integrationDetails: z.string().optional(),
});

type Values = z.infer<typeof schema>;

const toolOptions = ["Excel or Google Sheets", "WhatsApp", "Paper or notebooks", "Another software", "Nothing (completely manual)"];

interface Step3Props {
  onNext?: () => void;
  onPrev?: () => void;
  isLastSubStep?: boolean;
}

export default function Step3D({ onNext, onPrev, isLastSubStep = true }: Step3Props) {
  const { data, updateData, nextStep, prevStep } = useWizard();

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      currentTools: data.currentTools,
      teamSize: data.teamSize,
      painfulTask: data.painfulTask,
      needsIntegration: data.needsIntegration,
      integrationDetails: data.integrationDetails,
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

  const selectedTools = watch("currentTools");
  const needsIntegration = watch("needsIntegration");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Automate or Manage Something</h2>
        <p className="text-neutral-500 mt-2">The best internal tools are the ones that remove a specific pain. Let&apos;s identify yours.</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
        The best internal tools solve one specific pain exceptionally well. Trying to replace every spreadsheet at once usually results in a system nobody uses. We recommend starting with the single most painful process.
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base">What are you currently using to manage this?</Label>
          <div className="space-y-2">
            {toolOptions.map((opt) => (
              <div key={opt} className="flex items-center space-x-2">
                <Checkbox
                  id={`tool-${opt}`}
                  checked={selectedTools?.includes(opt)}
                  onCheckedChange={(checked) => {
                    setValue("currentTools", checked
                      ? [...(selectedTools || []), opt]
                      : selectedTools?.filter((v) => v !== opt) || []);
                  }}
                />
                <Label htmlFor={`tool-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </div>
          {errors.currentTools && <p className="text-sm text-red-500">{errors.currentTools.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Who will use this system?</Label>
          <RadioGroup defaultValue={data.teamSize} onValueChange={(val) => setValue("teamSize", val)}>
            {["Just me", "A small team (2-10 people)", "A larger team (10+)"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`team-${opt}`} />
                <Label htmlFor={`team-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.teamSize && <p className="text-sm text-red-500">{errors.teamSize.message}</p>}
        </div>

        <div className="space-y-3">
          <Label htmlFor="painfulTask" className="text-base">What is the most painful manual task you want this to eliminate?</Label>
          <Textarea id="painfulTask" className="min-h-[100px]" {...register("painfulTask")} placeholder="Be specific..." />
          {errors.painfulTask && <p className="text-sm text-red-500">{errors.painfulTask.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Does this need to connect to any existing software or data?</Label>
          <RadioGroup defaultValue={data.needsIntegration} onValueChange={(val) => setValue("needsIntegration", val)}>
            {["Yes", "No", "Not sure"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`integration-${opt}`} />
                <Label htmlFor={`integration-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.needsIntegration && <p className="text-sm text-red-500">{errors.needsIntegration.message}</p>}
        </div>

        {needsIntegration === "Yes" && (
          <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
            <Label htmlFor="integrationDetails" className="text-base">Which software?</Label>
            <Textarea id="integrationDetails" {...register("integrationDetails")} placeholder="e.g. QuickBooks, Mailchimp, custom API..." />
          </div>
        )}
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
