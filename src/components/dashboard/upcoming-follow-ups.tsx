import { CalendarClock } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { upcomingFollowUps } from "@/data/dashboard";

const priorityTone = {
  High: "red",
  Medium: "amber",
  Standard: "blue",
} as const;

export function UpcomingFollowUps() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>Upcoming follow-ups</CardTitle>
          <CardDescription>High-intent client actions scheduled for today.</CardDescription>
        </div>
        <CalendarClock className="h-5 w-5 text-[#64748B]" />
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {upcomingFollowUps.map((followUp) => (
            <div
              key={`${followUp.client}-${followUp.time}`}
              className="rounded-[18px] border border-[#E2E8F0] bg-white p-4"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="font-semibold tracking-[-0.02em] text-[#0F172A]">{followUp.client}</p>
                  <p className="mt-1 text-sm leading-6 text-[#64748B]">{followUp.context}</p>
                </div>
                <Badge tone={priorityTone[followUp.priority]}>{followUp.priority}</Badge>
              </div>
              <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                <span className="font-semibold text-[#0F172A]">{followUp.time}</span>
                <span className="text-[#64748B]">{followUp.owner}</span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
