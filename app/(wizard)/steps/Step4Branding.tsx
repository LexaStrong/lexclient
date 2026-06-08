"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useWizard } from "@/components/wizard/WizardContext";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import Image from "next/image";
import { cn } from "@/lib/utils";

const schema = z.object({
  hasLogo: z.string().min(1, "Please select if you have a logo."),
  primaryColor: z.string().min(1, "Primary color is required."),
  secondaryColor: z.string().optional(),
  accentColor: z.string().optional(),
  stylePreference: z.string().min(1, "Please select a style preference."),
  referenceUrls: z.array(z.string()).max(3),
  dislikeUrls: z.array(z.string()).max(2),
});

type Values = z.infer<typeof schema>;

const styles = [
  // Classic / Generic
  { id: "minimal", label: "Clean and Minimal", description: "White space, simple typography, understated", image: "/style-tiles/minimal.jpg" },
  { id: "bold", label: "Bold and Energetic", description: "Strong colors, large type, high visual impact", image: "/style-tiles/bold.jpg" },
  { id: "corporate", label: "Corporate and Professional", description: "Conservative, trust-building, structured", image: "/style-tiles/corporate.jpg" },
  { id: "warm", label: "Warm and Approachable", description: "Friendly tones, rounded shapes, conversational", image: "/style-tiles/warm.jpg" },
  { id: "elegant", label: "Elegant and Premium", description: "Dark tones or muted palette, refined, luxury feel", image: "/style-tiles/elegant.jpg" },
  { id: "technical", label: "Technical and Modern", description: "Dark mode, data-forward, developer-aesthetic", image: "/style-tiles/technical.jpg" },
  
  // Specific / Niche
  { id: "saas", label: "SaaS / Dashboard", description: "Data-dense, analytical, sidebar navigation", image: "/style-tiles/saas_dashboard.jpg" },
  { id: "mobile", label: "Mobile First / App", description: "Touch-friendly, bottom nav, card-based", image: "/style-tiles/mobile_app.jpg" },
  { id: "ecommerce", label: "E-commerce / Retail", description: "Product-focused, high-quality imagery grid", image: "/style-tiles/ecommerce_retail.jpg" },
  { id: "web3", label: "Web3 / Crypto", description: "Neon glows, dark mode, glassmorphism", image: "/style-tiles/web3_crypto.jpg" },
  { id: "creative", label: "Creative / Portfolio", description: "Asymmetrical layout, experimental typography", image: "/style-tiles/creative_portfolio.jpg" },
  { id: "playful", label: "Playful / Gamified", description: "Bright colors, rounded edges, 3D illustrations", image: "/style-tiles/playful_gamified.jpg" },
];

export default function Step4Branding() {
  const { data, updateData, nextStep, prevStep } = useWizard();

  const { register, handleSubmit, setValue, watch, formState: { errors } } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: {
      hasLogo: data.hasLogo,
      primaryColor: data.primaryColor || "#000000",
      secondaryColor: data.secondaryColor || "",
      accentColor: data.accentColor || "",
      stylePreference: data.stylePreference,
      referenceUrls: data.referenceUrls || ["", "", ""],
      dislikeUrls: data.dislikeUrls || ["", ""],
    },
  });

  const onSubmit = (values: Values) => {
    updateData(values);
    nextStep();
  };

  const stylePreference = watch("stylePreference");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold tracking-tight text-neutral-900">Branding and Visual Style</h2>
        <p className="text-neutral-500 mt-2">Good design starts with knowing your brand. Even rough answers here make a huge difference.</p>
      </div>

      <div className="space-y-6">
        <div className="space-y-3">
          <Label className="text-base">Do you have a logo?</Label>
          <RadioGroup defaultValue={data.hasLogo} onValueChange={(val) => setValue("hasLogo", val)}>
            {["Yes — upload here (PNG, SVG, JPG)", "Not yet"].map(opt => (
              <div key={opt} className="flex items-center space-x-2">
                <RadioGroupItem value={opt} id={`logo-${opt}`} />
                <Label htmlFor={`logo-${opt}`} className="font-normal">{opt}</Label>
              </div>
            ))}
          </RadioGroup>
          {errors.hasLogo && <p className="text-sm text-red-500">{errors.hasLogo.message}</p>}
          {watch("hasLogo") === "Yes — upload here (PNG, SVG, JPG)" && (
            <div className="pt-2 animate-in fade-in">
              <Input type="file" accept=".png,.jpg,.jpeg,.svg" />
              <p className="text-xs text-neutral-500 mt-1">Upload functionality will be wired up in Week 2</p>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-3">
            <Label className="text-base">Primary Brand Color</Label>
            <div className="flex items-center space-x-3">
              <Input type="color" className="w-14 h-10 p-1 cursor-pointer" {...register("primaryColor")} />
              <Input type="text" className="uppercase font-mono text-sm w-full" {...register("primaryColor")} />
            </div>
          </div>
          <div className="space-y-3">
            <Label className="text-base">Secondary Color (Optional)</Label>
            <div className="flex items-center space-x-3">
              <Input type="color" className="w-14 h-10 p-1 cursor-pointer" {...register("secondaryColor")} />
              <Input type="text" className="uppercase font-mono text-sm w-full" {...register("secondaryColor")} />
            </div>
          </div>
          <div className="space-y-3">
            <Label className="text-base">Accent Color (Optional)</Label>
            <div className="flex items-center space-x-3">
              <Input type="color" className="w-14 h-10 p-1 cursor-pointer" {...register("accentColor")} />
              <Input type="text" className="uppercase font-mono text-sm w-full" {...register("accentColor")} />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-base">Preferred Visual Style</Label>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {styles.map(style => (
              <div
                key={style.id}
                onClick={() => setValue("stylePreference", style.id)}
                className={cn(
                  "cursor-pointer rounded-xl border-2 overflow-hidden transition-all hover:border-neutral-400 group",
                  stylePreference === style.id ? "border-neutral-900 shadow-sm" : "border-neutral-200"
                )}
              >
                <div className="aspect-video bg-neutral-100 relative">
                  {style.image ? (
                    <Image src={style.image} alt={style.label} fill sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-neutral-400 text-sm">Preview</div>
                  )}
                </div>
                <div className="p-3 bg-white">
                  <h4 className="font-semibold text-sm">{style.label}</h4>
                  <p className="text-xs text-neutral-500 mt-1">{style.description}</p>
                </div>
              </div>
            ))}
          </div>
          {errors.stylePreference && <p className="text-sm text-red-500">{errors.stylePreference.message}</p>}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Websites you like the look of (Optional)</Label>
          {[0, 1, 2].map(idx => (
            <Input key={idx} placeholder="https://..." {...register(`referenceUrls.${idx}` as const)} />
          ))}
        </div>

        <div className="space-y-3">
          <Label className="text-base">Websites you don't want to look like (Optional)</Label>
          {[0, 1].map(idx => (
            <Input key={idx} placeholder="https://..." {...register(`dislikeUrls.${idx}` as const)} />
          ))}
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="outline" onClick={prevStep} size="lg">Back</Button>
        <Button type="submit" size="lg" className="px-8">Next Step</Button>
      </div>
    </form>
  );
}
