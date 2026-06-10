"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Download, TrendingUp } from "lucide-react";

import { ModuleHeader } from "@/components/crm/module-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { broadcastCampaigns, deals } from "@/data/crm";
import { formatCurrency } from "@/lib/formatters";

const conversion = [
  { stage: "New", value: 64 },
  { stage: "Qualified", value: 42 },
  { stage: "Visits", value: 28 },
  { stage: "Deals", value: 11 },
];

const productivity = [
  { agent: "Riya", visits: 14, deals: 5 },
  { agent: "Kabir", visits: 11, deals: 3 },
  { agent: "Ananya", visits: 8, deals: 3 },
];

const responseTime = [
  { day: "Mon", minutes: 18 },
  { day: "Tue", minutes: 14 },
  { day: "Wed", minutes: 11 },
  { day: "Thu", minutes: 9 },
  { day: "Fri", minutes: 12 },
];

const revenueByMonth = [
  { month: "Jan", received: 420000, due: 520000 },
  { month: "Feb", received: 610000, due: 710000 },
  { month: "Mar", received: 780000, due: 860000 },
  { month: "Apr", received: 920000, due: 1040000 },
  { month: "May", received: 680000, due: 890000 },
];

const dateRanges = ["Last 7 days", "Last 30 days", "This quarter", "Year to date"];

export default function ReportsPage() {
  const [range, setRange] = useState(dateRanges[1]);

  const brokerage = useMemo(() => deals.reduce((total, deal) => total + deal.brokerage, 0), []);
  const received = useMemo(() => deals.reduce((total, deal) => total + deal.brokerageReceived, 0), []);
  const closedDeals = deals.filter((deal) => deal.stage === "Closed Won").length;
  const siteVisits = 33;
  const deliveryRate = Math.round(
    (broadcastCampaigns.reduce((total, campaign) => total + campaign.delivered, 0) /
      broadcastCampaigns.reduce((total, campaign) => total + campaign.delivered + campaign.failed, 0)) * 100,
  );

  return (
    <motion.div className="space-y-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <ModuleHeader
        eyebrow="Analytics"
        title="Reports"
        description="Review lead conversion, response time, site visits, deals, revenue, productivity, and broadcast delivery health."
      >
        <label className="hidden items-center gap-2 text-sm font-semibold sm:flex">
          Date range
          <select value={range} onChange={(event) => setRange(event.target.value)} className="h-11 rounded-full border border-[#E2E8F0] bg-white px-4">
            {dateRanges.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <Button variant="secondary"><Download className="h-4 w-4" /> Export PDF</Button>
        <Button><TrendingUp className="h-4 w-4" /> Board Review</Button>
      </ModuleHeader>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <Metric label="Lead conversion" value="17.2%" note="New lead to deal" />
        <Metric label="Avg response time" value="12 min" note="Last 5 business days" />
        <Metric label="Site visits booked" value={siteVisits.toString()} note={`${range} view`} />
        <Metric label="Closed deals" value={closedDeals.toString()} note="Won this period" />
        <Metric label="Brokerage revenue" value={formatCurrency(received)} note={`${formatCurrency(brokerage - received)} outstanding`} />
        <Metric label="Delivery rate" value={`${deliveryRate}%`} note="WhatsApp campaigns" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <ChartCard title="Lead conversion funnel">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={conversion} margin={{ left: -20, right: 10 }}>
              <CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="stage" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
              <Tooltip contentStyle={{ border: "1px solid #E2E8F0", borderRadius: 16 }} />
              <Bar dataKey="value" fill="#2563EB" radius={[10, 10, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Response time">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={responseTime} margin={{ left: -20, right: 10 }}>
              <CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
              <Tooltip contentStyle={{ border: "1px solid #E2E8F0", borderRadius: 16 }} formatter={(value) => [`${value} min`, "Response"]} />
              <Line dataKey="minutes" stroke="#10B981" strokeWidth={3} type="monotone" dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <ChartCard title="Brokerage revenue trend">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueByMonth} margin={{ left: -10, right: 10 }}>
            <CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} />
            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} tickFormatter={(value) => `${value / 100000}L`} />
            <Tooltip contentStyle={{ border: "1px solid #E2E8F0", borderRadius: 16 }} formatter={(value) => [formatCurrency(Number(value)), ""]} />
            <Bar dataKey="due" fill="#CBD5E1" radius={[8, 8, 0, 0]} name="Due" />
            <Bar dataKey="received" fill="#2563EB" radius={[8, 8, 0, 0]} name="Received" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <Card>
        <CardHeader>
          <CardTitle>Agent productivity</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-3">
          {productivity.map((agent) => (
            <div key={agent.agent} className="grid gap-3 rounded-[18px] border border-[#E2E8F0] p-4 sm:grid-cols-[1fr_auto_auto] sm:items-center">
              <p className="font-bold">{agent.agent}</p>
              <span className="text-sm text-[#64748B]">{agent.visits} site visits</span>
              <span className="text-sm font-semibold text-[#0F172A]">{agent.deals} deals closed</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </motion.div>
  );
}

function Metric({ label, value, note }: { label: string; value: string; note: string }) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm font-semibold text-[#64748B]">{label}</p>
        <p className="mt-2 text-2xl font-bold tracking-[-0.03em] text-[#0F172A]">{value}</p>
        <p className="mt-2 text-xs font-semibold text-[#64748B]">{note}</p>
      </CardContent>
    </Card>
  );
}

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
