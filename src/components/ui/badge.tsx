import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type BadgeTone = "blue" | "emerald" | "gold" | "navy" | "amber" | "red" | "slate";

const badgeTones: Record<BadgeTone, string> = {
  blue: "border-blue-200 bg-blue-50 text-blue-700",
  emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
  gold: "border-[#E8D89C] bg-[#FBF7E8] text-[#8A6A11]",
  navy: "border-slate-200 bg-slate-100 text-slate-800",
  amber: "border-amber-200 bg-amber-50 text-amber-700",
  red: "border-red-200 bg-red-50 text-red-700",
  slate: "border-slate-200 bg-white text-slate-600",
};

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
};

export function Badge({ className, tone = "slate", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
        badgeTones[tone],
        className,
      )}
      {...props}
    />
  );
}
