import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BadgeIndianRupee,
  Building2,
  CheckCircle2,
  Clock3,
  Target,
  UsersRound,
} from "lucide-react";

import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { DashboardKpi, KpiIcon, KpiTone } from "@/types/dashboard";

const toneClasses: Record<KpiTone, { icon: string; glow: string; accent: string }> = {
  blue: {
    icon: "bg-blue-50 text-[#2563EB]",
    glow: "from-blue-500/10",
    accent: "text-[#2563EB]",
  },
  emerald: {
    icon: "bg-emerald-50 text-[#10B981]",
    glow: "from-emerald-500/10",
    accent: "text-[#10B981]",
  },
  gold: {
    icon: "bg-[#FBF7E8] text-[#8A6A11]",
    glow: "from-[#D4AF37]/15",
    accent: "text-[#8A6A11]",
  },
  navy: {
    icon: "bg-slate-100 text-[#0F172A]",
    glow: "from-slate-900/10",
    accent: "text-[#0F172A]",
  },
  amber: {
    icon: "bg-amber-50 text-[#F59E0B]",
    glow: "from-amber-500/10",
    accent: "text-[#B45309]",
  },
  red: {
    icon: "bg-red-50 text-[#EF4444]",
    glow: "from-red-500/10",
    accent: "text-[#EF4444]",
  },
};

const iconMap: Record<KpiIcon, typeof UsersRound> = {
  leads: UsersRound,
  qualified: Target,
  properties: Building2,
  deals: CheckCircle2,
  revenue: BadgeIndianRupee,
  commission: Clock3,
};

export function KpiCard({ metric }: { metric: DashboardKpi }) {
  const Icon = iconMap[metric.icon];
  const TrendIcon =
    metric.trend === "up" ? ArrowUpRight : metric.trend === "down" ? ArrowDownRight : ArrowRight;
  const tone = toneClasses[metric.tone];

  return (
    <Card className="group relative overflow-hidden p-5 transition-transform duration-200 hover:-translate-y-0.5 sm:p-6">
      <div className={cn("absolute inset-x-0 top-0 h-24 bg-gradient-to-b to-transparent", tone.glow)} />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#64748B]">{metric.label}</p>
          <p className="mt-3 text-2xl font-bold tracking-[-0.04em] text-[#0F172A] sm:text-3xl">
            {metric.value}
          </p>
        </div>
        <div className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-2xl", tone.icon)}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
      <div className="relative mt-5 flex items-center justify-between gap-3">
        <p className="text-sm leading-5 text-[#64748B]">{metric.helper}</p>
        <span className={cn("inline-flex items-center gap-1 text-sm font-semibold", tone.accent)}>
          <TrendIcon className="h-4 w-4" />
          {metric.delta}
        </span>
      </div>
    </Card>
  );
}
