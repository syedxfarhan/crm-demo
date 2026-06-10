"use client";

import { useMemo, useState } from "react";
import { MessageCircle, Sparkles } from "lucide-react";

import { ModuleHeader } from "@/components/crm/module-header";
import { StatusBadge } from "@/components/crm/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { leads, properties } from "@/data/crm";
import { formatCurrency } from "@/lib/formatters";
import type { Lead, Property } from "@/types/crm";

export default function MatchingPage() {
  const [leadId, setLeadId] = useState(leads[0].id);
  const [sharedProperty, setSharedProperty] = useState<string | null>(null);
  const selectedLead = leads.find((lead) => lead.id === leadId) ?? leads[0];

  const matches = useMemo(() => {
    return properties
      .map((property) => scoreMatch(selectedLead, property))
      .sort((a, b) => b.score - a.score);
  }, [selectedLead]);

  return (
    <div className="space-y-6">
      <ModuleHeader
        eyebrow="Matching"
        title="Client-Property Matching"
        description="Select a lead and review locally ranked listings by location fit, budget fit, configuration, and policy alignment."
      >
        <Button><Sparkles className="h-4 w-4" /> Recalculate Matches</Button>
      </ModuleHeader>

      <div className="grid gap-6 xl:grid-cols-[0.82fr_1.18fr]">
        <Card>
          <CardHeader><CardTitle>Lead Selection</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <select value={leadId} onChange={(event) => setLeadId(event.target.value)} className="h-12 w-full rounded-full border border-[#E2E8F0] bg-white px-4 text-sm font-semibold">
              {leads.map((lead) => <option key={lead.id} value={lead.id}>{lead.fullName}</option>)}
            </select>
            <div className="rounded-[20px] bg-[#F8FAFC] p-4">
              <p className="text-xl font-bold tracking-[-0.03em]">{selectedLead.fullName}</p>
              <p className="mt-2 text-sm leading-6 text-[#64748B]">
                {selectedLead.configuration} for {selectedLead.intent.toLowerCase()} in {selectedLead.preferredLocations.join(", ")} with budget {formatCurrency(selectedLead.budget)}.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <StatusBadge value={selectedLead.stage} />
                <StatusBadge value={selectedLead.priority} />
                <Badge>{selectedLead.assignedAgent}</Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {matches.map(({ property, score, reasons }) => (
            <Card key={property.id}>
              <CardContent className="grid gap-4 p-4 lg:grid-cols-[180px_1fr_auto] lg:items-center">
                <img src={property.coverImage} alt="" className="h-36 w-full rounded-[18px] object-cover lg:h-32" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-bold tracking-[-0.03em]">{property.title}</h2>
                    <Badge tone="blue">{score}% match</Badge>
                    <StatusBadge value={property.status} />
                  </div>
                  <p className="mt-2 text-sm text-[#64748B]">{property.locality} / {property.configuration} / {formatCurrency(property.rent)}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {reasons.map((reason) => <Badge key={reason}>{reason}</Badge>)}
                  </div>
                </div>
                <Button onClick={() => setSharedProperty(property.title)} className="w-full lg:w-auto">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {sharedProperty ? (
        <Card className="border-emerald-200 bg-emerald-50">
          <CardContent className="flex flex-col gap-3 p-4 text-sm font-semibold text-emerald-800 sm:flex-row sm:items-center sm:justify-between">
            WhatsApp preview created for {selectedLead.fullName}: {sharedProperty} brochure and visit slots are ready to share.
            <Button variant="secondary" size="sm" onClick={() => setSharedProperty(null)}>Dismiss</Button>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}

function scoreMatch(lead: Lead, property: Property) {
  const reasons: string[] = [];
  let score = 35;
  if (lead.preferredLocations.includes(property.locality)) {
    score += 25;
    reasons.push("Location fit");
  }
  if (property.rent <= lead.budget) {
    score += 20;
    reasons.push("Budget fit");
  }
  if (property.configuration === lead.configuration) {
    score += 15;
    reasons.push("Configuration fit");
  }
  if ((!lead.bachelor || property.bachelorsAllowed !== "No") && (!lead.pets || property.petsAllowed !== "No")) {
    score += 5;
    reasons.push("Policy fit");
  }
  return { property, score: Math.min(score, 100), reasons };
}
