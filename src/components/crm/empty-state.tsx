import type { LucideIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <div className="grid place-items-center rounded-[22px] border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-14 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white shadow-sm">
        <Icon className="h-6 w-6 text-[#2563EB]" />
      </div>
      <p className="mt-5 text-lg font-bold text-[#0F172A]">{title}</p>
      <p className="mt-2 max-w-md text-sm leading-6 text-[#64748B]">{description}</p>
      {actionLabel && onAction ? (
        <Button className="mt-6" onClick={onAction}>
          {actionLabel}
        </Button>
      ) : null}
    </div>
  );
}
