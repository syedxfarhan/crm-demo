"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Phone, UserPlus, X } from "lucide-react";

import { leads, pipelineStages } from "@/data/crm";
import type { Lead, LeadStage } from "@/types/crm";
import { ModuleHeader } from "@/components/crm/module-header";
import { SearchFilterBar } from "@/components/crm/filters";
import { StatusBadge } from "@/components/crm/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/formatters";

const all = "All";

export default function LeadsPage() {
  const [search, setSearch] = useState("");
  const [stage, setStage] = useState(all);
  const [priority, setPriority] = useState(all);
  const [intent, setIntent] = useState(all);
  const [view, setView] = useState("Table");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(leads[0]);

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      const haystack = `${lead.fullName} ${lead.phone} ${lead.email} ${lead.preferredLocations.join(" ")} ${lead.assignedAgent}`.toLowerCase();
      return (
        haystack.includes(search.toLowerCase()) &&
        (stage === all || lead.stage === stage) &&
        (priority === all || lead.priority === priority) &&
        (intent === all || lead.intent === intent)
      );
    });
  }, [intent, priority, search, stage]);

  return (
    <div className="space-y-6">
      <ModuleHeader
        eyebrow="Core CRM"
        title="Lead Management"
        description="Search, qualify, assign, and move rental-first enquiries through the Interspace pipeline."
      >
        <Button variant="secondary">
          <Phone className="h-4 w-4" />
          Log Call
        </Button>
        <Button>
          <UserPlus className="h-4 w-4" />
          Add Lead
        </Button>
      </ModuleHeader>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        view={view}
        onViewChange={setView}
        views={["Table", "Kanban"]}
        filters={[
          { label: "Stage", value: stage, options: [all, ...pipelineStages], onChange: setStage },
          { label: "Priority", value: priority, options: [all, "High", "Medium", "Low"], onChange: setPriority },
          { label: "Intent", value: intent, options: [all, "Rent", "Buy"], onChange: setIntent },
        ]}
      />

      {view === "Table" ? (
        <Card>
          <CardContent className="p-0">
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[980px] text-left text-sm">
                <thead className="border-b border-[#E2E8F0] text-xs uppercase tracking-wide text-[#64748B]">
                  <tr>
                    {["Lead", "Budget", "Preference", "Stage", "Priority", "Agent", ""].map((heading) => (
                      <th key={heading} className="px-5 py-4 font-bold">{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-5 py-4">
                        <button className="text-left" onClick={() => setSelectedLead(lead)}>
                          <span className="block font-semibold text-[#0F172A]">{lead.fullName}</span>
                          <span className="text-xs text-[#64748B]">{lead.phone}</span>
                        </button>
                      </td>
                      <td className="px-5 py-4 font-semibold">{formatCurrency(lead.budget)}</td>
                      <td className="px-5 py-4 text-[#64748B]">
                        {lead.configuration} in {lead.preferredLocations.join(", ")}
                      </td>
                      <td className="px-5 py-4"><StatusBadge value={lead.stage} /></td>
                      <td className="px-5 py-4"><StatusBadge value={lead.priority} /></td>
                      <td className="px-5 py-4 text-[#64748B]">{lead.assignedAgent}</td>
                      <td className="px-5 py-4 text-right">
                        <Button variant="ghost" size="sm" onClick={() => setSelectedLead(lead)}>
                          Profile <ArrowRight className="h-4 w-4" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid gap-3 p-4 lg:hidden">
              {filteredLeads.map((lead) => <LeadCard key={lead.id} lead={lead} onOpen={() => setSelectedLead(lead)} />)}
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 xl:grid-cols-3 2xl:grid-cols-4">
          {pipelineStages.slice(0, 8).map((stageName) => (
            <Card key={stageName} className="min-h-[220px]">
              <CardHeader>
                <div className="flex items-center justify-between gap-3">
                  <CardTitle className="text-base">{stageName}</CardTitle>
                  <Badge>{filteredLeads.filter((lead) => lead.stage === stageName).length}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {filteredLeads.filter((lead) => lead.stage === stageName).map((lead) => (
                  <LeadCard key={lead.id} lead={lead} onOpen={() => setSelectedLead(lead)} compact />
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {selectedLead ? <LeadDrawer lead={selectedLead} onClose={() => setSelectedLead(null)} /> : null}
    </div>
  );
}

function LeadCard({ lead, onOpen, compact = false }: { lead: Lead; onOpen: () => void; compact?: boolean }) {
  return (
    <button onClick={onOpen} className="rounded-[18px] border border-[#E2E8F0] bg-white p-4 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-[#0F172A]">{lead.fullName}</p>
          <p className="mt-1 text-xs text-[#64748B]">{lead.configuration} / {lead.intent} / {formatCurrency(lead.budget)}</p>
        </div>
        <StatusBadge value={lead.priority} />
      </div>
      {!compact ? <p className="mt-3 text-sm leading-6 text-[#64748B]">{lead.preferredLocations.join(", ")} / {lead.assignedAgent}</p> : null}
    </button>
  );
}

function LeadDrawer({ lead, onClose }: { lead: Lead; onClose: () => void }) {
  const [localStage, setLocalStage] = useState<LeadStage>(lead.stage);
  const [agent, setAgent] = useState(lead.assignedAgent);

  return (
    <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-[440px] overflow-y-auto border-l border-[#E2E8F0] bg-white p-5 shadow-2xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Badge tone="blue">{lead.intent} lead</Badge>
          <h2 className="mt-3 text-2xl font-bold tracking-[-0.03em]">{lead.fullName}</h2>
          <p className="mt-1 text-sm text-[#64748B]">{lead.phone} / {lead.email}</p>
        </div>
        <Button variant="secondary" size="icon" onClick={onClose} aria-label="Close profile">
          <X className="h-4 w-4" />
        </Button>
      </div>
      <div className="mt-6 grid gap-4">
        <Info label="Budget" value={formatCurrency(lead.budget)} />
        <Info label="Preferred locations" value={lead.preferredLocations.join(", ")} />
        <Info label="Requirement" value={`${lead.configuration} ${lead.propertyType}`} />
        <Info label="Move-in" value={new Date(lead.moveInDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} />
        <label className="grid gap-2 text-sm font-semibold">
          Stage
          <select value={localStage} onChange={(event) => setLocalStage(event.target.value as LeadStage)} className="h-11 rounded-full border border-[#E2E8F0] px-4">
            {pipelineStages.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Assigned agent
          <select value={agent} onChange={(event) => setAgent(event.target.value)} className="h-11 rounded-full border border-[#E2E8F0] px-4">
            {["Riya Mehta", "Kabir Sethi", "Ananya Bose"].map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <div className="rounded-[18px] bg-[#F8FAFC] p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-[#64748B]">Notes</p>
          <p className="mt-2 text-sm leading-6 text-[#0F172A]">{lead.notes}</p>
        </div>
      </div>
    </aside>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[18px] border border-[#E2E8F0] p-4">
      <p className="text-xs font-bold uppercase tracking-wide text-[#64748B]">{label}</p>
      <p className="mt-1 font-semibold text-[#0F172A]">{value}</p>
    </div>
  );
}
