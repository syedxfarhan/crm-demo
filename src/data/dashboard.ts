import type {
  AgentPerformance,
  DashboardKpi,
  FollowUp,
  FunnelPoint,
  RevenuePoint,
} from "@/types/dashboard";

export const dashboardKpis: DashboardKpi[] = [
  {
    label: "New leads",
    value: "128",
    helper: "48 rental enquiries today",
    delta: "+18.4%",
    trend: "up",
    tone: "blue",
    icon: "leads",
  },
  {
    label: "Qualified leads",
    value: "74",
    helper: "Ready for property sharing",
    delta: "+11.2%",
    trend: "up",
    tone: "emerald",
    icon: "qualified",
  },
  {
    label: "Active properties",
    value: "212",
    helper: "146 rental listings available",
    delta: "+9 new",
    trend: "up",
    tone: "gold",
    icon: "properties",
  },
  {
    label: "Deals closed",
    value: "31",
    helper: "24 rentals and 7 sales",
    delta: "+6.8%",
    trend: "up",
    tone: "navy",
    icon: "deals",
  },
  {
    label: "Monthly revenue",
    value: "INR 42.8 L",
    helper: "Brokerage booked this month",
    delta: "+15.1%",
    trend: "up",
    tone: "emerald",
    icon: "revenue",
  },
  {
    label: "Pending commissions",
    value: "INR 8.6 L",
    helper: "Awaiting finance closure",
    delta: "12 invoices",
    trend: "steady",
    tone: "amber",
    icon: "commission",
  },
];

export const revenueTrend: RevenuePoint[] = [
  { month: "Jan", rentals: 14.2, sales: 9.4 },
  { month: "Feb", rentals: 15.8, sales: 11.1 },
  { month: "Mar", rentals: 18.6, sales: 10.8 },
  { month: "Apr", rentals: 20.4, sales: 13.7 },
  { month: "May", rentals: 24.1, sales: 18.7 },
  { month: "Jun", rentals: 26.5, sales: 16.3 },
];

export const leadFunnel: FunnelPoint[] = [
  { stage: "New Lead", leads: 500 },
  { stage: "Contacted", leads: 386 },
  { stage: "Qualified", leads: 251 },
  { stage: "Properties Shared", leads: 176 },
  { stage: "Site Visit", leads: 96 },
  { stage: "Negotiation", leads: 48 },
  { stage: "Closed Won", leads: 31 },
];

export const agentPerformance: AgentPerformance[] = [
  {
    name: "Riya Mehta",
    role: "Senior Rental Advisor",
    closedDeals: 12,
    revenue: "INR 11.4 L",
    responseTime: "7 min",
    score: 94,
  },
  {
    name: "Arjun Nair",
    role: "Sales Consultant",
    closedDeals: 8,
    revenue: "INR 15.8 L",
    responseTime: "11 min",
    score: 89,
  },
  {
    name: "Neha Rao",
    role: "Rental Specialist",
    closedDeals: 7,
    revenue: "INR 8.6 L",
    responseTime: "9 min",
    score: 86,
  },
  {
    name: "Karan Shetty",
    role: "Client Partner",
    closedDeals: 4,
    revenue: "INR 7.0 L",
    responseTime: "14 min",
    score: 78,
  },
];

export const upcomingFollowUps: FollowUp[] = [
  {
    client: "Ananya Kapoor",
    context: "Share Koramangala 3 BHK shortlist",
    time: "10:30 AM",
    priority: "High",
    owner: "Riya Mehta",
  },
  {
    client: "Vikram Sethi",
    context: "Confirm Embassy Meadows site visit",
    time: "12:00 PM",
    priority: "High",
    owner: "Arjun Nair",
  },
  {
    client: "Priya Menon",
    context: "Follow up on Anaa Signature feedback",
    time: "03:15 PM",
    priority: "Medium",
    owner: "Neha Rao",
  },
  {
    client: "Sameer Bhat",
    context: "Discuss rental agreement clauses",
    time: "05:00 PM",
    priority: "Standard",
    owner: "Karan Shetty",
  },
];
