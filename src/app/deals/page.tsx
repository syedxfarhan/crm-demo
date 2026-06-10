"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Handshake, IndianRupee } from "lucide-react";

import { EmptyState } from "@/components/crm/empty-state";
import { SearchFilterBar } from "@/components/crm/filters";
import { ModuleHeader } from "@/components/crm/module-header";
import { StatusBadge } from "@/components/crm/status";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { deals } from "@/data/crm";
import { formatCurrency } from "@/lib/formatters";

const all = "All";

const revenueTrend = [
  { month: "Jan", received: 180000, outstanding: 42000 },
  { month: "Feb", received: 240000, outstanding: 38000 },
  { month: "Mar", received: 310000, outstanding: 52000 },
  { month: "Apr", received: 290000, outstanding: 61000 },
  { month: "May", received: 220000, outstanding: 48000 },
];

export default function DealsPage() {
  const [search, setSearch] = useState("");
  const [payment, setPayment] = useState(all);
  const filteredDeals = useMemo(() => deals.filter((deal) => {
    const text = `${deal.client} ${deal.property} ${deal.agent}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (payment === all || deal.paymentStatus === payment);
  }), [payment, search]);

  const brokerage = filteredDeals.reduce((total, deal) => total + deal.brokerage, 0);
  const received = filteredDeals.reduce((total, deal) => total + deal.brokerageReceived, 0);
  const commission = filteredDeals.reduce((total, deal) => total + deal.agentCommission, 0);

  return (
    <motion.div className="space-y-6" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <ModuleHeader eyebrow="Revenue" title="Deal Management" description="Track negotiations, token amounts, close dates, brokerage, commissions, and payment status.">
        <Button><Handshake className="h-4 w-4" /> New Deal</Button>
      </ModuleHeader>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Summary label="Brokerage due" value={formatCurrency(brokerage)} />
        <Summary label="Brokerage received" value={formatCurrency(received)} />
        <Summary label="Agent commission" value={formatCurrency(commission)} />
        <Summary label="Outstanding" value={formatCurrency(brokerage - received)} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Revenue trend</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={revenueTrend} margin={{ left: -10, right: 10 }}>
              <CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} tickFormatter={(value) => `${value / 100000}L`} />
              <Tooltip contentStyle={{ border: "1px solid #E2E8F0", borderRadius: 16 }} formatter={(value) => [formatCurrency(Number(value)), ""]} />
              <Bar dataKey="received" fill="#2563EB" radius={[8, 8, 0, 0]} name="Received" />
              <Bar dataKey="outstanding" fill="#F59E0B" radius={[8, 8, 0, 0]} name="Outstanding" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <SearchFilterBar search={search} onSearchChange={setSearch} filters={[{ label: "Payment", value: payment, options: [all, "Pending", "Partially Paid", "Received"], onChange: setPayment }]} />

      {filteredDeals.length === 0 ? (
        <EmptyState icon={Handshake} title="No deals match" description="Adjust your search or payment filter to review brokerage and commission records." actionLabel="Clear filters" onAction={() => { setSearch(""); setPayment(all); }} />
      ) : (
        <Card>
          <CardContent className="grid gap-4 p-4">
            {filteredDeals.map((deal) => (
              <motion.div key={deal.id} layout className="grid gap-4 rounded-[20px] border border-[#E2E8F0] bg-white p-4 lg:grid-cols-[1fr_1.35fr_1fr_auto] lg:items-center">
                <div>
                  <p className="font-bold">{deal.client}</p>
                  <p className="mt-1 text-sm text-[#64748B]">{deal.property} / {deal.stage}</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm xl:grid-cols-3">
                  <span>Price: <b>{formatCurrency(deal.negotiatedPrice)}</b></span>
                  <span>Token: <b>{formatCurrency(deal.tokenAmount)}</b></span>
                  <span>Brokerage: <b>{formatCurrency(deal.brokerage)}</b></span>
                  <span>Received: <b>{formatCurrency(deal.brokerageReceived)}</b></span>
                  <span>Commission: <b>{formatCurrency(deal.agentCommission)}</b></span>
                  <span>Outstanding: <b>{formatCurrency(deal.brokerage - deal.brokerageReceived)}</b></span>
                  <span>Close: <b>{new Date(deal.closeDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</b></span>
                </div>
                <StatusBadge value={deal.paymentStatus} />
                <Button variant="secondary" size="sm">Update Payment</Button>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}

function Summary({ label, value }: { label: string; value: string }) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm text-[#64748B]">{label}</CardTitle>
          <IndianRupee className="h-4 w-4 text-[#2563EB]" />
        </div>
      </CardHeader>
      <CardContent><p className="text-2xl font-bold tracking-[-0.04em]">{value}</p></CardContent>
    </Card>
  );
}
