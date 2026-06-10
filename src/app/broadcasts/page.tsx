"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CalendarClock, RadioTower, Send } from "lucide-react";

import { EmptyState } from "@/components/crm/empty-state";
import { SearchFilterBar } from "@/components/crm/filters";
import { ModuleHeader } from "@/components/crm/module-header";
import { StatusBadge } from "@/components/crm/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { broadcastCampaigns, broadcastTemplates, leads } from "@/data/crm";

const audiences = [
  "All leads",
  "Qualified leads",
  "Owners",
  "Closed clients",
  "Custom segment: Koramangala 3 BHK",
];

export default function BroadcastsPage() {
  const [search, setSearch] = useState("");
  const [audience, setAudience] = useState(audiences[0]);
  const [templateId, setTemplateId] = useState(broadcastTemplates[0].id);
  const [schedule, setSchedule] = useState("2026-05-16T10:30");
  const selectedTemplate = broadcastTemplates.find((template) => template.id === templateId) ?? broadcastTemplates[0];
  const previewLead = leads[0];

  const campaigns = useMemo(() => broadcastCampaigns.filter((campaign) => {
    const text = `${campaign.name} ${campaign.audience} ${campaign.status}`.toLowerCase();
    return text.includes(search.toLowerCase());
  }), [search]);

  const preview = selectedTemplate.body
    .replaceAll("{{name}}", previewLead.fullName.split(" ")[0])
    .replaceAll("{{property}}", "Anaa Signature")
    .replaceAll("{{locality}}", "Koramangala")
    .replaceAll("{{rent}}", "INR 1.18 L")
    .replaceAll("{{slot}}", "Saturday, 11:30 AM");

  return (
    <div className="space-y-6">
      <ModuleHeader
        eyebrow="WhatsApp"
        title="Broadcast Center"
        description="Build audience lists, choose reusable templates, preview personalization, schedule sends, and monitor delivery status."
      >
        <Button variant="secondary"><CalendarClock className="h-4 w-4" /> Schedule</Button>
        <Button><Send className="h-4 w-4" /> Create Broadcast</Button>
      </ModuleHeader>

      <motion.div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardHeader>
            <CardTitle>Composer</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <label className="grid gap-2 text-sm font-semibold">
              Audience
              <select value={audience} onChange={(event) => setAudience(event.target.value)} className="h-11 rounded-full border border-[#E2E8F0] px-4">
                {audiences.map((item) => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Template
              <select value={templateId} onChange={(event) => setTemplateId(event.target.value)} className="h-11 rounded-full border border-[#E2E8F0] px-4">
                {broadcastTemplates.map((template) => <option key={template.id} value={template.id}>{template.name}</option>)}
              </select>
            </label>
            <label className="grid gap-2 text-sm font-semibold">
              Schedule
              <input value={schedule} onChange={(event) => setSchedule(event.target.value)} type="datetime-local" className="h-11 rounded-full border border-[#E2E8F0] px-4" />
            </label>
            <div className="rounded-[20px] border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <motion.div className="flex items-center justify-between gap-3" layout>
                <Badge tone="emerald">{selectedTemplate.category}</Badge>
                <span className="text-xs font-bold text-[#64748B]">{audience}</span>
              </motion.div>
              <p className="mt-4 text-sm leading-7 text-[#0F172A]">{preview}</p>
              <p className="mt-4 text-xs font-semibold text-[#64748B]">
                Preview recipient: {previewLead.fullName} / Scheduled {new Date(schedule).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" })}
              </p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <SearchFilterBar search={search} onSearchChange={setSearch} />
          <Card>
            <CardContent className="grid gap-3 p-4">
              {campaigns.length === 0 ? (
                <EmptyState
                  icon={RadioTower}
                  title="No campaigns found"
                  description="Try a different search term or create a new broadcast for your selected audience."
                  actionLabel="Clear search"
                  onAction={() => setSearch("")}
                />
              ) : (
                campaigns.map((campaign) => (
                  <motion.div key={campaign.id} layout className="grid gap-4 rounded-[18px] border border-[#E2E8F0] bg-white p-4 lg:grid-cols-[1fr_auto] lg:items-center">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-bold text-[#0F172A]">{campaign.name}</p>
                        <StatusBadge value={campaign.status} />
                      </div>
                      <p className="mt-2 text-sm text-[#64748B]">{campaign.audience} / {campaign.scheduledFor}</p>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-center text-sm">
                      <Metric label="Delivered" value={campaign.delivered.toString()} />
                      <Metric label="Failed" value={campaign.failed.toString()} />
                      <Metric label="Reply rate" value={`${campaign.replyRate}%`} />
                    </div>
                  </motion.div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] bg-[#F8FAFC] px-3 py-2">
      <p className="text-xs font-semibold text-[#64748B]">{label}</p>
      <p className="mt-1 font-bold text-[#0F172A]">{value}</p>
    </div>
  );
}
