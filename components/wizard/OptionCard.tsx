"use client";

import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface OptionCardProps {
  id: string;
  value: string;
  label: string;
  description?: string;
  type?: "radio" | "checkbox";
  checked?: boolean;
  onSelect?: (value: string) => void;
  onCheckedChange?: (checked: boolean) => void;
}

export function OptionCard({
  id,
  value,
  label,
  description,
  type = "radio",
  checked = false,
  onSelect,
  onCheckedChange,
}: OptionCardProps) {
  const handleClick = () => {
    if (type === "radio" && onSelect) {
      onSelect(value);
    } else if (type === "checkbox" && onCheckedChange) {
      onCheckedChange(!checked);
    }
  };

  return (
    <div
      id={id}
      role={type}
      aria-checked={checked}
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      className={cn(
        "flex items-center gap-3 rounded-xl border-2 bg-white p-5 cursor-pointer transition-all duration-200 ease-in-out select-none",
        "hover:border-slate-400 hover:bg-slate-50/80",
        checked
          ? "border-blue-600 bg-blue-50/60 shadow-md"
          : "border-slate-200"
      )}
    >
      {/* Visual indicator */}
      {type === "checkbox" ? (
        <div
          className={cn(
            "flex-shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200",
            checked ? "bg-blue-600 border-blue-600" : "border-slate-300 bg-white"
          )}
        >
          {checked && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
        </div>
      ) : (
        <div
          className={cn(
            "flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200",
            checked ? "border-blue-600" : "border-slate-300"
          )}
        >
          {checked && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
        </div>
      )}

      <div className="flex flex-col">
        <span className="font-medium text-slate-900 text-base">{label}</span>
        {description && (
          <span className="text-slate-500 font-normal text-sm mt-1">{description}</span>
        )}
      </div>
    </div>
  );
}
