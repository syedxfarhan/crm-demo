"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Bell, Building2, Home, Save } from "lucide-react";

import { ModuleHeader } from "@/components/crm/module-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stages = ["New Lead", "Contacted", "Qualified", "Properties Shared", "Site Visit Scheduled", "Negotiation", "Token Paid", "Closed Won"];

export default function SettingsPage() {
  const [whatsapp, setWhatsapp] = useState(true);
  const [email, setEmail] = useState(true);
  const [ownerAlerts, setOwnerAlerts] = useState(false);
  const [autoMatch, setAutoMatch] = useState(true);
  const [brochureWatermark, setBrochureWatermark] = useState(true);

  return (
    <motion.div className="space-y-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <ModuleHeader
        eyebrow="Admin"
        title="Settings"
        description="Configure company profile, CRM preferences, pipeline stages, property defaults, notifications, and integration placeholders for the demo workspace."
      >
        <Button variant="secondary"><Building2 className="h-4 w-4" /> Workspace</Button>
        <Button><Save className="h-4 w-4" /> Save Changes</Button>
      </ModuleHeader>

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Company Profile</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Field label="Company name" value="Interspace Realtors" />
            <Field label="Primary market" value="Bengaluru rentals and sales" />
            <Field label="Default currency" value="INR" />
            <Field label="Brokerage policy" value="One month rent for rentals, negotiated rate for sales" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>CRM Preferences</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Lead SLA" value="15 minutes" />
              <Field label="Default owner follow-up" value="48 hours" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#0F172A]">Pipeline stages</p>
              <motion.div className="mt-3 flex flex-wrap gap-2" layout>
                {stages.map((stage) => <Badge key={stage} tone="blue">{stage}</Badge>)}
              </motion.div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2"><Home className="h-5 w-5 text-[#2563EB]" /> Property Settings</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-2">
          <Field label="Default listing visibility" value="Internal + client share links" />
          <Field label="Rent display format" value="Monthly INR with maintenance note" />
          <Field label="Mandatory brochure fields" value="Floor plan, locality map, owner policy" />
          <Field label="Default deposit policy" value="10 months rent for premium rentals" />
          <Toggle label="Auto-match new leads to inventory" checked={autoMatch} onChange={setAutoMatch} />
          <Toggle label="Watermark shared brochures" checked={brochureWatermark} onChange={setBrochureWatermark} />
        </CardContent>
      </Card>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Notifications</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <Toggle label="WhatsApp broadcast summaries" checked={whatsapp} onChange={setWhatsapp} />
            <Toggle label="Email invoice reminders" checked={email} onChange={setEmail} />
            <Toggle label="Owner agreement alerts" checked={ownerAlerts} onChange={setOwnerAlerts} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Integration Placeholders</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {["WhatsApp Business API", "Google Calendar", "Payment Gateway", "Document Storage"].map((item) => (
              <div key={item} className="flex items-center justify-between gap-3 rounded-[18px] border border-[#E2E8F0] p-4">
                <div>
                  <p className="font-semibold text-[#0F172A]">{item}</p>
                  <p className="mt-1 text-sm text-[#64748B]">Demo placeholder, no external connection</p>
                </div>
                <Badge tone="slate">Not connected</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      <input defaultValue={value} className="h-11 rounded-full border border-[#E2E8F0] px-4 text-sm outline-none" />
    </label>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button type="button" onClick={() => onChange(!checked)} className="flex items-center justify-between gap-3 rounded-[18px] border border-[#E2E8F0] p-4 text-left">
      <span className="flex items-center gap-3 font-semibold text-[#0F172A]"><Bell className="h-4 w-4 text-[#2563EB]" /> {label}</span>
      <span className={`h-6 w-11 rounded-full p-1 transition ${checked ? "bg-[#2563EB]" : "bg-[#CBD5E1]"}`}>
        <span className={`block h-4 w-4 rounded-full bg-white transition ${checked ? "translate-x-5" : ""}`} />
      </span>
    </button>
  );
}
