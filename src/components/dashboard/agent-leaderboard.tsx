import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { agentPerformance } from "@/data/dashboard";

export function AgentLeaderboard() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>Agent leaderboard</CardTitle>
          <CardDescription>Productivity, response speed, and booked brokerage.</CardDescription>
        </div>
        <Badge tone="gold">May cycle</Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {agentPerformance.map((agent, index) => (
            <div
              key={agent.name}
              className="rounded-[18px] border border-[#E2E8F0] bg-white p-4 transition-colors hover:bg-[#F8FAFC]"
            >
              <div className="flex items-start gap-4">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-[#0F172A] text-sm font-bold text-white">
                  {index + 1}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="font-semibold tracking-[-0.02em] text-[#0F172A]">{agent.name}</p>
                      <p className="text-sm text-[#64748B]">{agent.role}</p>
                    </div>
                    <Badge tone={index === 0 ? "emerald" : "slate"}>
                      {agent.score}% score
                    </Badge>
                  </div>
                  <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                    <Stat label="Closed deals" value={String(agent.closedDeals)} />
                    <Stat label="Revenue" value={agent.revenue} />
                    <Stat label="Response" value={agent.responseTime} />
                  </div>
                  <div className="mt-4 h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-[#2563EB]"
                      style={{ width: `${agent.score}%` }}
                    />
                  </div>
                </div>
                <ArrowUpRight className="hidden h-5 w-5 text-[#64748B] sm:block" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#94A3B8]">{label}</p>
      <p className="mt-1 font-semibold text-[#0F172A]">{value}</p>
    </div>
  );
}
