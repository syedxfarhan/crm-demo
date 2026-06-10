"use client";

import { useMemo, useState } from "react";
import { Mail, MessageSquareText, Phone, StickyNote } from "lucide-react";

import { SearchFilterBar } from "@/components/crm/filters";
import { ModuleHeader } from "@/components/crm/module-header";
import { StatusBadge } from "@/components/crm/status";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { communicationLogs } from "@/data/crm";
import type { CommunicationChannel } from "@/types/crm";
import { cn } from "@/lib/utils";

const channels: CommunicationChannel[] = ["Calls", "Emails", "WhatsApp", "Internal Notes"];
const icons = { Calls: Phone, Emails: Mail, WhatsApp: MessageSquareText, "Internal Notes": StickyNote };

export default function CommunicationPage() {
  const [search, setSearch] = useState("");
  const [channel, setChannel] = useState<CommunicationChannel>("WhatsApp");
  const [composed, setComposed] = useState(false);
  const filteredLogs = useMemo(() => communicationLogs.filter((log) => {
    const text = `${log.subject} ${log.participant} ${log.property} ${log.agent}`.toLowerCase();
    return log.channel === channel && text.includes(search.toLowerCase());
  }), [channel, search]);

  return (
    <div className="space-y-6">
      <ModuleHeader eyebrow="Timeline" title="Communication Center" description="Unified calls, emails, WhatsApp updates, and internal notes for client and owner conversations.">
        <Button onClick={() => setComposed(true)}><MessageSquareText className="h-4 w-4" /> Compose</Button>
      </ModuleHeader>
      <div className="flex overflow-x-auto rounded-full border border-[#E2E8F0] bg-white p-1">
        {channels.map((item) => {
          const Icon = icons[item];
          return (
            <button key={item} onClick={() => setChannel(item)} className={cn("flex h-11 items-center gap-2 rounded-full px-4 text-sm font-bold transition", channel === item ? "bg-[#0F172A] text-white" : "text-[#64748B] hover:text-[#0F172A]")}>
              <Icon className="h-4 w-4" /> {item}
            </button>
          );
        })}
      </div>
      <SearchFilterBar search={search} onSearchChange={setSearch} />
      <div className="grid gap-4 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardContent className="space-y-4 p-4">
            {filteredLogs.map((log) => (
              <div key={log.id} className="rounded-[20px] border border-[#E2E8F0] bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-bold">{log.subject}</p>
                    <p className="mt-1 text-sm text-[#64748B]">{log.participant} / {log.property} / {log.time}</p>
                  </div>
                  <StatusBadge value={log.sentiment} />
                </div>
                <p className="mt-3 text-sm leading-6 text-[#0F172A]">{log.body}</p>
              </div>
            ))}
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <h2 className="text-lg font-bold tracking-[-0.03em]">Compose Panel</h2>
            <textarea className="mt-4 min-h-40 w-full rounded-[18px] border border-[#E2E8F0] p-4 text-sm outline-none" placeholder="Draft a local note or message..." />
            <Button className="mt-4 w-full" onClick={() => setComposed(true)}>Log Activity</Button>
            {composed ? <p className="mt-4 rounded-[16px] bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">Activity logged locally for the demo timeline.</p> : null}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
