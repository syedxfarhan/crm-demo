export type KpiTone = "blue" | "emerald" | "gold" | "navy" | "amber" | "red";
export type KpiIcon = "leads" | "qualified" | "properties" | "deals" | "revenue" | "commission";

export type DashboardKpi = {
  label: string;
  value: string;
  helper: string;
  delta: string;
  trend: "up" | "down" | "steady";
  tone: KpiTone;
  icon: KpiIcon;
};

export type RevenuePoint = {
  month: string;
  rentals: number;
  sales: number;
};

export type FunnelPoint = {
  stage: string;
  leads: number;
};

export type AgentPerformance = {
  name: string;
  role: string;
  closedDeals: number;
  revenue: string;
  responseTime: string;
  score: number;
};

export type FollowUp = {
  client: string;
  context: string;
  time: string;
  priority: "High" | "Medium" | "Standard";
  owner: string;
};
