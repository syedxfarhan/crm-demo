import { AgentLeaderboard } from "@/components/dashboard/agent-leaderboard";
import { DashboardHero } from "@/components/dashboard/dashboard-hero";
import { KpiGrid } from "@/components/dashboard/kpi-grid";
import { LeadFunnelChart } from "@/components/dashboard/lead-funnel-chart";
import { RecentActivityList } from "@/components/dashboard/recent-activity-list";
import { RevenueTrendChart } from "@/components/dashboard/revenue-trend-chart";
import { UpcomingFollowUps } from "@/components/dashboard/upcoming-follow-ups";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <DashboardHero />
      <KpiGrid />
      <div className="grid gap-6 xl:grid-cols-[1.35fr_0.85fr]">
        <RevenueTrendChart />
        <LeadFunnelChart />
      </div>
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <AgentLeaderboard />
        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-1">
          <RecentActivityList />
          <UpcomingFollowUps />
        </div>
      </div>
    </div>
  );
}
