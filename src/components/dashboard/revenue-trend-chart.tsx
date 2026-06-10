"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { ChartFrame } from "@/components/dashboard/chart-frame";
import { Badge } from "@/components/ui/badge";
import { revenueTrend } from "@/data/dashboard";

export function RevenueTrendChart() {
  return (
    <ChartFrame
      title="Revenue trend"
      description="Brokerage booked across rentals and property sales."
      action={<Badge tone="emerald">INR 42.8 L this month</Badge>}
    >
      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueTrend} margin={{ left: -20, right: 8, top: 10, bottom: 0 }}>
            <defs>
              <linearGradient id="rentalRevenue" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#2563EB" stopOpacity={0.32} />
                <stop offset="95%" stopColor="#2563EB" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="salesRevenue" x1="0" x2="0" y1="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.26} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#E2E8F0" strokeDasharray="4 4" vertical={false} />
            <XAxis axisLine={false} dataKey="month" tickLine={false} tick={{ fill: "#64748B", fontSize: 12 }} />
            <YAxis
              axisLine={false}
              tickFormatter={(value) => `${value}L`}
              tickLine={false}
              tick={{ fill: "#64748B", fontSize: 12 }}
            />
            <Tooltip
              contentStyle={{
                border: "1px solid #E2E8F0",
                borderRadius: 16,
                boxShadow: "0 18px 48px rgba(15, 23, 42, 0.12)",
              }}
              formatter={(value: unknown, name: unknown) => [
                `INR ${Number(value)} L`,
                name === "rentals" ? "Rentals" : "Sales",
              ]}
            />
            <Area
              dataKey="rentals"
              fill="url(#rentalRevenue)"
              name="Rentals"
              stroke="#2563EB"
              strokeWidth={3}
              type="monotone"
            />
            <Area
              dataKey="sales"
              fill="url(#salesRevenue)"
              name="Sales"
              stroke="#10B981"
              strokeWidth={3}
              type="monotone"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartFrame>
  );
}
