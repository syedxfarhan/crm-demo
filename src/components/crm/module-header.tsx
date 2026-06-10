import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";

type ModuleHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function ModuleHeader({ eyebrow, title, description, children }: ModuleHeaderProps) {
  return (
    <div className="flex flex-col gap-5 rounded-[24px] border border-[#E2E8F0] bg-white/85 p-5 shadow-[0_18px_48px_rgba(15,23,42,0.08)] sm:p-6 xl:flex-row xl:items-end xl:justify-between">
      <div className="max-w-3xl">
        <Badge tone="gold">{eyebrow}</Badge>
        <h1 className="mt-4 text-3xl font-bold tracking-[-0.04em] text-[#0F172A] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 text-sm leading-7 text-[#64748B] sm:text-base">{description}</p>
      </div>
      {children ? <div className="flex flex-wrap gap-2">{children}</div> : null}
    </div>
  );
}
