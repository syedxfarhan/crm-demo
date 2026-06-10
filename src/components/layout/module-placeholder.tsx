import { ArrowLeft, Clock3 } from "lucide-react";
import Link from "next/link";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type ModulePlaceholderProps = {
  title: string;
  phase: "Phase 2" | "Phase 3";
  description: string;
};

export function ModulePlaceholder({ title, phase, description }: ModulePlaceholderProps) {
  return (
    <div className="grid min-h-[62vh] place-items-center">
      <Card className="max-w-2xl p-6 text-center sm:p-10">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#0F172A] text-white">
          <Clock3 className="h-6 w-6" />
        </div>
        <Badge tone={phase === "Phase 2" ? "blue" : "gold"} className="mt-6">
          {phase} module
        </Badge>
        <h1 className="mt-5 text-3xl font-bold tracking-[-0.04em] text-[#0F172A] sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-7 text-[#64748B] sm:text-base">{description}</p>
        <Button asChild variant="secondary" className="mt-8">
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" />
            Return to Dashboard
          </Link>
        </Button>
      </Card>
    </div>
  );
}
