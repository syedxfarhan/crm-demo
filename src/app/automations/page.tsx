"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bot, PlayCircle } from "lucide-react";

import { ModuleHeader } from "@/components/crm/module-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { automationWorkflows } from "@/data/crm";

export default function AutomationsPage() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(Object.fromEntries(automationWorkflows.map((workflow) => [workflow.id, workflow.enabled])));

  return (
    <div className="space-y-6">
      <ModuleHeader
        eyebrow="Workflow"
        title="Automation Workflows"
        description="Preview PRD automations for lead assignment, overdue reminders, invoice triggers, and post-closure service tickets."
      >
        <Button variant="secondary"><PlayCircle className="h-4 w-4" /> Test Run</Button>
        <Button><Bot className="h-4 w-4" /> New Workflow</Button>
      </ModuleHeader>

      <div className="grid gap-4 xl:grid-cols-2">
        {automationWorkflows.map((workflow, index) => {
          const active = enabled[workflow.id];
          return (
            <motion.article
              key={workflow.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
            >
              <Card>
                <CardContent className="grid gap-5 p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-bold text-[#0F172A]">{workflow.name}</p>
                        <Badge tone={active ? "emerald" : "slate"}>{active ? "Enabled" : "Paused"}</Badge>
                      </div>
                      <p className="mt-2 text-sm text-[#64748B]">Owner: {workflow.owner}</p>
                    </div>
                    <button onClick={() => setEnabled((current) => ({ ...current, [workflow.id]: !active }))} className={`h-6 w-11 rounded-full p-1 transition ${active ? "bg-[#10B981]" : "bg-[#CBD5E1]"}`} aria-label="Toggle workflow">
                      <span className={`block h-4 w-4 rounded-full bg-white transition ${active ? "translate-x-5" : ""}`} />
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
                    <Step label="Trigger" value={workflow.trigger} />
                    <span className="hidden h-px bg-[#CBD5E1] sm:block" />
                    <Step label="Action" value={workflow.action} />
                  </div>
                </CardContent>
              </Card>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}

function Step({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[18px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-[#64748B]">{label}</p>
      <p className="mt-2 text-sm font-semibold leading-6 text-[#0F172A]">{value}</p>
    </div>
  );
}
