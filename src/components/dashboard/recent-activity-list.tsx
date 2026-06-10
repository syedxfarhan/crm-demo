import { recentActivities } from "@/data/activities";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { ActivityTone } from "@/types/activity";

const dotTones: Record<ActivityTone, string> = {
  blue: "bg-[#2563EB]",
  emerald: "bg-[#10B981]",
  gold: "bg-[#D4AF37]",
  amber: "bg-[#F59E0B]",
  red: "bg-[#EF4444]",
  navy: "bg-[#0F172A]",
};

export function RecentActivityList() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>Recent activity</CardTitle>
          <CardDescription>Operational updates across leads, owners, and finance.</CardDescription>
        </div>
        <Badge tone="slate">Live demo data</Badge>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="relative pl-6">
              <span className={cn("absolute left-0 top-1.5 h-2.5 w-2.5 rounded-full", dotTones[activity.tone])} />
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <p className="text-sm font-semibold text-[#0F172A]">{activity.title}</p>
                  <span className="text-xs text-[#94A3B8]">{activity.timestamp}</span>
                </div>
                <p className="text-sm leading-6 text-[#64748B]">{activity.description}</p>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                  {activity.actor}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
