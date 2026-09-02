"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

const schema = z.object({
  mobilePlatform: z.string().min(1, "Please select target platforms."),
  needsPushNotifications: z.string().min(1, "Please select notification preference."),
  needsOfflineMode: z.string().min(1, "Please select offline capability."),
});

type Values = z.infer<typeof schema>;

interface Step3Props {
  onNext?: () => void;
  onPrev?: () => void;
  isLastSubStep?: boolean;
}

export default function Step3E({ onNext, onPrev, isLastSubStep = true }: Step3Props) {
  const { data, updateData, nextStep, prevStep } = useWizard();

  const { handleSubmit, setValue, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      mobilePlatform: data.mobilePlatform || "Cross-platform (iOS and Android)",
      needsPushNotifications: data.needsPushNotifications || "Yes, essential for user engagement",
      needsOfflineMode: data.needsOfflineMode || "Basic caching",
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
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Mobile Application</h2>
        <p className="text-neutral-500 mt-2">Mobile apps put your brand directly in your users&apos; pockets. Let&apos;s scope your mobile requirements.</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
        Cross-platform mobile apps (built with React Native or Flutter) share 90%+ code across iOS and Android, dramatically reducing launch time and maintenance costs.
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base">Target Platforms</Label>
          <RadioGroup defaultValue={data.mobilePlatform || "Cross-platform (iOS and Android)"} onValueChange={(val) => setValue("mobilePlatform", val)}>
            {["Cross-platform (iOS and Android)", "Android only (Ghana priority)", "iOS only"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`platform-${opt}`} />
                <Label htmlFor={`platform-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.mobilePlatform && <p className="text-sm text-red-500">{errors.mobilePlatform.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Do you need Push Notifications?</Label>
          <RadioGroup defaultValue={data.needsPushNotifications || "Yes, essential for user engagement"} onValueChange={(val) => setValue("needsPushNotifications", val)}>
            {["Yes, essential for user engagement", "Simple transactional alerts only", "Not needed for initial version"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`notif-${opt}`} />
                <Label htmlFor={`notif-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.needsPushNotifications && <p className="text-sm text-red-500">{errors.needsPushNotifications.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Offline Functionality</Label>
          <RadioGroup defaultValue={data.needsOfflineMode || "Basic caching"} onValueChange={(val) => setValue("needsOfflineMode", val)}>
            {["Full offline capability with background sync", "Basic caching of downloaded data", "Online only (requires active internet)"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`offline-${opt}`} />
                <Label htmlFor={`offline-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.needsOfflineMode && <p className="text-sm text-red-500">{errors.needsOfflineMode.message}</p>}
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
