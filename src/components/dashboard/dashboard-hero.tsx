import { ArrowUpRight, CalendarDays } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function DashboardHero() {
  return (
    <section className="overflow-hidden rounded-[24px] border border-[#E2E8F0] bg-[#0F172A] shadow-[0_24px_70px_rgba(15,23,42,0.22)]">
      <div className="relative px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <div className="absolute right-0 top-0 h-64 w-64 rounded-full bg-[#2563EB]/30 blur-3xl" />
        <div className="absolute bottom-0 right-28 h-40 w-40 rounded-full bg-[#D4AF37]/20 blur-3xl" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <Badge tone="gold" className="border-[#D4AF37]/40 bg-[#D4AF37]/15 text-[#F8E7A4]">
              Executive CRM overview
            </Badge>
            <h1 className="mt-5 text-3xl font-bold tracking-[-0.04em] text-white sm:text-4xl lg:text-[42px]">
              Interspace portfolio and pipeline performance
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
              Monitor lead response, property inventory, revenue visibility, and high-priority follow-ups from one refined operating dashboard.
            </p>
          </div>
          <div className="grid gap-3 sm:flex lg:grid">
            <Button className="bg-white text-[#0F172A] shadow-none hover:bg-slate-100">
              Review Pipeline
              <ArrowUpRight className="h-4 w-4" />
            </Button>
            <Button variant="ghost" className="border border-white/15 text-white hover:bg-white/10 hover:text-white">
              <CalendarDays className="h-4 w-4" />
              Today
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
