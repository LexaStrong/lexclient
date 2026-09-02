"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

const schema = z.object({
  productTypes: z.array(z.string()).min(1, "Please select at least one product type."),
  productCount: z.string().min(1, "Please select the approximate number of products."),
  paymentMethods: z.array(z.string()).min(1, "Please select at least one payment method."),
  needsDelivery: z.string().min(1, "Please select delivery needs."),
  needsInventory: z.string().min(1, "Please select inventory tracking needs."),
  productPhotos: z.string().min(1, "Please tell us about your product photos."),
});

type Values = z.infer<typeof schema>;

const prodTypesOptions = ["Physical products", "Digital downloads (ebooks/files/etc)", "Services or appointments", "Subscriptions"];
const paymentOptions = ["MTN MoMo", "Vodafone Cash", "AirtelTigo Money", "Visa/Mastercard", "Cash on delivery"];

interface Step3Props {
  onNext?: () => void;
  onPrev?: () => void;
  isLastSubStep?: boolean;
}

export default function Step3B({ onNext, onPrev, isLastSubStep = true }: Step3Props) {
  const { data, updateData, nextStep, prevStep } = useWizard();

  const { handleSubmit, setValue, watch, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      productTypes: data.productTypes,
      productCount: data.productCount,
      paymentMethods: data.paymentMethods,
      needsDelivery: data.needsDelivery,
      needsInventory: data.needsInventory,
      productPhotos: data.productPhotos,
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

  const selectedProdTypes = watch("productTypes");
  const selectedPayments = watch("paymentMethods");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Sell Products or Services</h2>
        <p className="text-neutral-500 mt-2">Ecommerce is more than just a shop. Let&apos;s make sure we build what your customers actually need.</p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 text-sm text-blue-800">
        Physical product stores typically take 4 to 8 weeks to build. Stores with 100+ products or complex delivery rules take longer. Digital product stores (selling files or courses) are simpler and faster to launch.
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base">What are you selling?</Label>
          <div className="space-y-2">
            {prodTypesOptions.map((opt) => (
              <div key={opt} className="flex items-center space-x-2">
                <Checkbox
                  id={`prod-${opt}`}
                  checked={selectedProdTypes?.includes(opt)}
                  onCheckedChange={(checked) => {
                    setValue("productTypes", checked
                      ? [...(selectedProdTypes || []), opt]
                      : selectedProdTypes?.filter((v) => v !== opt) || []);
                  }}
                />
                <Label htmlFor={`prod-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </div>
          {errors.productTypes && <p className="text-sm text-red-500">{errors.productTypes.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Approximately how many products?</Label>
          <RadioGroup defaultValue={data.productCount} onValueChange={(val) => setValue("productCount", val)}>
            {["Fewer than 20", "20 to 100", "More than 100"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`count-${opt}`} />
                <Label htmlFor={`count-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.productCount && <p className="text-sm text-red-500">{errors.productCount.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">How will customers pay?</Label>
          <div className="space-y-2">
            {paymentOptions.map((opt) => (
              <div key={opt} className="flex items-center space-x-2">
                <Checkbox
                  id={`pay-${opt}`}
                  checked={selectedPayments?.includes(opt)}
                  onCheckedChange={(checked) => {
                    setValue("paymentMethods", checked
                      ? [...(selectedPayments || []), opt]
                      : selectedPayments?.filter((v) => v !== opt) || []);
                  }}
                />
                <Label htmlFor={`pay-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </div>
          {errors.paymentMethods && <p className="text-sm text-red-500">{errors.paymentMethods.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Do you need delivery or shipping management?</Label>
          <RadioGroup defaultValue={data.needsDelivery} onValueChange={(val) => setValue("needsDelivery", val)}>
            {["Yes", "No", "Not sure"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`delivery-${opt}`} />
                <Label htmlFor={`delivery-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.needsDelivery && <p className="text-sm text-red-500">{errors.needsDelivery.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Do you need inventory tracking?</Label>
          <RadioGroup defaultValue={data.needsInventory} onValueChange={(val) => setValue("needsInventory", val)}>
            {["Yes, I need to track stock levels", "No, unlimited or manual tracking is fine"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`inventory-${opt}`} />
                <Label htmlFor={`inventory-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.needsInventory && <p className="text-sm text-red-500">{errors.needsInventory.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Do you have product photos ready?</Label>
          <RadioGroup defaultValue={data.productPhotos} onValueChange={(val) => setValue("productPhotos", val)}>
            {["Yes, professional photos", "Yes, phone photos", "Not yet"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`photos-${opt}`} />
                <Label htmlFor={`photos-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.productPhotos && <p className="text-sm text-red-500">{errors.productPhotos.message}</p>}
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
