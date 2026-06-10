"use client";

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

import { ChartFrame } from "@/components/dashboard/chart-frame";
import { Badge } from "@/components/ui/badge";
import { leadFunnel } from "@/data/dashboard";

export function LeadFunnelChart() {
  return (
    <ChartFrame
      title="Lead funnel"
      description="Conversion from enquiry to closed-won outcomes."
      action={<Badge tone="blue">6.2% close rate</Badge>}
    >
      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={leadFunnel} layout="vertical" margin={{ left: 26, right: 8, top: 8, bottom: 8 }}>
            <CartesianGrid horizontal={false} stroke="#E2E8F0" strokeDasharray="4 4" />
            <XAxis axisLine={false} tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} type="number" />
            <YAxis
              axisLine={false}
              dataKey="stage"
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
              type="category"
              width={118}
            />
            <Tooltip
              contentStyle={{
                border: "1px solid #E2E8F0",
                borderRadius: 16,
                boxShadow: "0 18px 48px rgba(15, 23, 42, 0.12)",
              }}
              formatter={(value: unknown) => [`${Number(value)} leads`, "Volume"]}
            />
            <Bar dataKey="leads" fill="#2563EB" radius={[0, 10, 10, 0]} barSize={18} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </ChartFrame>
  );
}
