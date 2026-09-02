"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

const schema = z.object({
  targetDate: z.string().optional(),
  dateFlexible: z.boolean().optional(),
  budgetBand: z.string().min(1, "Please select an approximate budget."),
  additionalNotes: z.string().optional(),
}).refine(data => data.targetDate || data.dateFlexible, {
  message: "Please provide a target date or select 'flexible'.",
  path: ["targetDate"],
});

type Values = z.infer<typeof schema>;

const budgetOptions = [
  "Under GH₵2,000",
  "GH₵2,000 - GH₵5,000",
  "GH₵5,000 - GH₵10,000",
  "GH₵10,000 - GH₵20,000",
  "GH₵20,000+",
  "I'm not sure yet (need guidance)",
];

export default function Step5Constraints() {
  const { data, updateData, nextStep, prevStep } = useWizard();

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      targetDate: data.targetDate,
      dateFlexible: data.dateFlexible,
      budgetBand: data.budgetBand,
      additionalNotes: data.additionalNotes,
    },
  });

  const onSubmit = (values: Values) => {
    updateData(values);
    nextStep();
  };

  const isFlexible = watch("dateFlexible");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Practical Constraints</h2>
        <p className="text-neutral-500 mt-2">Honest timelines and budgets make everyone&apos;s life easier. These are kept confidential.</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
        Budget ranges help us recommend the right solution for your situation, not the most expensive one. If you&apos;re unsure, select &quot;I&apos;m not sure yet&quot; and we&apos;ll talk through options together.
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base">When do you need this live?</Label>
          <div className="space-y-4">
            <Input 
              type="date" 
              {...register("targetDate")} 
              disabled={isFlexible}
              className={isFlexible ? "opacity-50" : ""}
            />
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="dateFlexible" 
                checked={isFlexible}
                onCheckedChange={(checked) => {
                  setValue("dateFlexible", checked as boolean);
                  if (checked) setValue("targetDate", "");
                }}
              />
              <Label htmlFor="dateFlexible" className="font-normal">I&apos;m flexible (no fixed deadline)</Label>
            </div>
          </div>
          {errors.targetDate && <p className="text-sm text-red-500">{errors.targetDate.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Approximate budget</Label>
          <RadioGroup defaultValue={data.budgetBand} onValueChange={(val) => setValue("budgetBand", val)}>
            {budgetOptions.map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`budget-${opt}`} />
                <Label htmlFor={`budget-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.budgetBand && <p className="text-sm text-red-500">{errors.budgetBand.message}</p>}
        </div>

        <div className="space-y-3">
          <Label htmlFor="additionalNotes" className="text-base">Is there anything else you want us to know? (Optional)</Label>
          <Textarea 
            id="additionalNotes" 
            className="min-h-[100px]" 
            {...register("additionalNotes")} 
            placeholder="Any specific features, constraints, or concerns we haven't covered?"
          />
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="outline" onClick={prevStep} size="lg">Back</Button>
        <Button type="submit" size="lg" className="px-8">Next Step</Button>
      </div>
    </form>
  );
}
