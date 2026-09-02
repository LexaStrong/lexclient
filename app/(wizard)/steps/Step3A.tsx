"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const schema = z.object({
  logoReady: z.string().min(1, "Please select your logo status."),
  pageCount: z.string().min(1, "Please select the number of pages."),
  needsBlog: z.string().min(1, "Please tell us if you need a blog."),
  formType: z.string().min(1, "Please select the type of form needed."),
  contentReady: z.string().min(1, "Please select your content readiness."),
});

type Values = z.infer<typeof schema>;

interface Step3Props {
  onNext?: () => void;
  onPrev?: () => void;
  isLastSubStep?: boolean;
}

export default function Step3A({ onNext, onPrev, isLastSubStep = true }: Step3Props) {
  const { data, updateData, nextStep, prevStep } = useWizard();

  const { handleSubmit, setValue, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      logoReady: data.logoReady,
      pageCount: data.pageCount,
      needsBlog: data.needsBlog,
      formType: data.formType,
      contentReady: data.contentReady,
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
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Get Found Online</h2>
        <p className="text-neutral-500 mt-2">A great web presence sets the right first impression. Let&apos;s figure out what yours needs.</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
        Most service businesses need at minimum: a homepage, an about page, a services page, and a contact form. A blog helps with Google search ranking but requires regular updates to be effective.
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base">Do you have an existing logo and brand colors?</Label>
          <RadioGroup defaultValue={data.logoReady} onValueChange={(val) => setValue("logoReady", val)}>
            {["Yes, fully ready", "I have a logo but need colors", "I need both designed"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`logo-${opt}`} />
                <Label htmlFor={`logo-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.logoReady && <p className="text-sm text-red-500">{errors.logoReady.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">How many pages does your site need?</Label>
          <RadioGroup defaultValue={data.pageCount} onValueChange={(val) => setValue("pageCount", val)}>
            {["Just a homepage", "Standard 5-page site", "Larger"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`pages-${opt}`} />
                <Label htmlFor={`pages-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.pageCount && <p className="text-sm text-red-500">{errors.pageCount.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Do you need a blog or news section?</Label>
          <RadioGroup defaultValue={data.needsBlog} onValueChange={(val) => setValue("needsBlog", val)}>
            {["Yes", "No", "Not sure"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`blog-${opt}`} />
                <Label htmlFor={`blog-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.needsBlog && <p className="text-sm text-red-500">{errors.needsBlog.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Do you need a contact form or booking form?</Label>
          <RadioGroup defaultValue={data.formType} onValueChange={(val) => setValue("formType", val)}>
            {["Contact form only", "Booking/appointment form", "Both", "Neither"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`form-${opt}`} />
                <Label htmlFor={`form-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.formType && <p className="text-sm text-red-500">{errors.formType.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Do you have your written content ready?</Label>
          <RadioGroup defaultValue={data.contentReady} onValueChange={(val) => setValue("contentReady", val)}>
            {["Yes, fully written", "I have notes but need help", "I need content written from scratch"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`content-${opt}`} />
                <Label htmlFor={`content-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.contentReady && <p className="text-sm text-red-500">{errors.contentReady.message}</p>}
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
