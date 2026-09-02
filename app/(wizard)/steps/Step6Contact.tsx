"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";

const schema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  businessName: z.string().min(2, "Please enter your business or organisation name."),
  location: z.string().min(2, "Please enter your location (City/Country)."),
  socialTag: z.string().optional(),
  email: z.string().email("Please enter a valid email address."),
  phone: z.string().min(9, "Please enter a valid phone number (include +233)."),
  preferredContact: z.string().min(1, "Please select a preferred contact method."),
});

type Values = z.infer<typeof schema>;

export default function Step6Contact() {
  const { data, updateData, nextStep, prevStep } = useWizard();

  const { register, handleSubmit, setValue, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      fullName: data.fullName,
      businessName: data.businessName,
      location: data.location,
      socialTag: data.socialTag,
      email: data.email,
      phone: data.phone,
      preferredContact: data.preferredContact,
    },
  });

  const onSubmit = (values: Values) => {
    updateData(values);
    nextStep();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Your Contact Details</h2>
        <p className="text-neutral-500 mt-2">We&apos;ll review your details and reach out via your preferred method.</p>
      </div>

      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <Label htmlFor="fullName" className="text-base">Full Name</Label>
            <Input id="fullName" autoComplete="name" {...register("fullName")} placeholder="Kofi Mensah" />
            {errors.fullName && <p className="text-sm text-red-500">{errors.fullName.message}</p>}
          </div>

          <div className="space-y-3">
            <Label htmlFor="businessName" className="text-base">Business or Organisation Name</Label>
            <Input id="businessName" autoComplete="organization" {...register("businessName")} placeholder="Mensah Logistics" />
            {errors.businessName && <p className="text-sm text-red-500">{errors.businessName.message}</p>}
          </div>

          <div className="space-y-3">
            <Label htmlFor="location" className="text-base">Location</Label>
            <Input id="location" autoComplete="address-level2" {...register("location")} placeholder="e.g. Accra, Ghana" />
            {errors.location && <p className="text-sm text-red-500">{errors.location.message}</p>}
          </div>

          <div className="space-y-3">
            <Label htmlFor="socialTag" className="text-base">Social Media Tag / Handle (Optional)</Label>
            <Input id="socialTag" {...register("socialTag")} placeholder="e.g. @lextechgh" />
          </div>

          <div className="space-y-3">
            <Label htmlFor="email" className="text-base">Email Address</Label>
            <Input id="email" type="email" inputMode="email" autoComplete="email" {...register("email")} placeholder="kofi@example.com" />
            {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
          </div>

          <div className="space-y-3">
            <Label htmlFor="phone" className="text-base">Phone Number</Label>
            <Input id="phone" type="tel" inputMode="tel" autoComplete="tel" {...register("phone")} placeholder="+233 55 123 4567" />
            {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-base">Preferred way to follow up</Label>
          <RadioGroup defaultValue={data.preferredContact} onValueChange={(val) => setValue("preferredContact", val)}>
            {["Email", "WhatsApp", "Phone call"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`contact-${opt}`} />
                <Label htmlFor={`contact-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.preferredContact && <p className="text-sm text-red-500">{errors.preferredContact.message}</p>}
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="outline" onClick={prevStep} size="lg">Back</Button>
        <Button type="submit" size="lg" className="px-8">Next Step</Button>
      </div>
    </form>
  );
}
