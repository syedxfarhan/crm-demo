"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ClipboardCheck, Wrench } from "lucide-react";

import { EmptyState } from "@/components/crm/empty-state";
import { SearchFilterBar } from "@/components/crm/filters";
import { ModuleHeader } from "@/components/crm/module-header";
import { StatusBadge } from "@/components/crm/status";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { serviceTickets } from "@/data/crm";
import type { ServiceTicketStatus } from "@/types/crm";

const all = "All";
const statuses: ServiceTicketStatus[] = ["Open", "Assigned", "In Progress", "Completed", "Closed"];
const types = ["Cleaning", "Painting", "Electrical", "Plumbing", "Utility Setup"];
const vendors = ["Sparkle Homes", "Urban Paint Studio", "BrightFix Electricals", "AquaFix Plumbing", "Internal Ops", "Society Admin"];

export default function ServicesPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(all);
  const [type, setType] = useState(all);
  const [localStatuses, setLocalStatuses] = useState<Record<string, ServiceTicketStatus>>(
    Object.fromEntries(serviceTickets.map((ticket) => [ticket.id, ticket.status])),
  );
  const [assignments, setAssignments] = useState<Record<string, string>>(
    Object.fromEntries(serviceTickets.map((ticket) => [ticket.id, ticket.vendor])),
  );

  const filtered = useMemo(() => serviceTickets.filter((ticket) => {
    const currentStatus = localStatuses[ticket.id] ?? ticket.status;
    const text = `${ticket.title} ${ticket.property} ${ticket.tenant} ${assignments[ticket.id] ?? ticket.vendor}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (status === all || currentStatus === status) && (type === all || ticket.type === type);
  }), [assignments, localStatuses, search, status, type]);

  return (
    <div className="space-y-6">
      <ModuleHeader
        eyebrow="Operations"
        title="Post-Sales Services"
        description="Coordinate deep cleaning, painting, electrical, plumbing, and utility setup requests after token and closure."
      >
        <Button variant="secondary"><ClipboardCheck className="h-4 w-4" /> Vendor Board</Button>
        <Button><Wrench className="h-4 w-4" /> New Ticket</Button>
      </ModuleHeader>

      <motion.div className="grid gap-4 md:grid-cols-3 xl:grid-cols-5" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
        {statuses.map((item) => (
          <Summary key={item} label={item} value={Object.values(localStatuses).filter((value) => value === item).length} />
        ))}
      </motion.div>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filters={[
          { label: "Status", value: status, options: [all, ...statuses], onChange: setStatus },
          { label: "Type", value: type, options: [all, ...types], onChange: setType },
        ]}
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={Wrench}
          title="No service tickets match"
          description="Adjust your search or filters, or create a new ticket for post-closure support."
          actionLabel="Clear filters"
          onAction={() => {
            setSearch("");
            setStatus(all);
            setType(all);
          }}
        />
      ) : (
        <div className="grid gap-4 xl:grid-cols-2">
          {filtered.map((ticket, index) => (
            <motion.article
              key={ticket.id}
              layout
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <Card>
                <CardContent className="grid gap-4 p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="font-bold text-[#0F172A]">{ticket.title}</p>
                      <p className="mt-1 text-sm text-[#64748B]">{ticket.property} / {ticket.tenant}</p>
                    </div>
                    <StatusBadge value={localStatuses[ticket.id] ?? ticket.status} />
                  </div>
                  <p className="text-sm leading-6 text-[#64748B]">{ticket.notes}</p>
                  <div className="grid gap-3 text-sm sm:grid-cols-3">
                    <Info label="Type" value={ticket.type} />
                    <Info label="Owner" value={ticket.owner} />
                    <Info label="Due" value={new Date(ticket.dueDate).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} />
                  </div>
                  <label className="grid gap-2 text-sm font-semibold">
                    Assigned vendor
                    <select
                      value={assignments[ticket.id] ?? ticket.vendor}
                      onChange={(event) => setAssignments((current) => ({ ...current, [ticket.id]: event.target.value }))}
                      className="h-11 rounded-full border border-[#E2E8F0] px-4"
                    >
                      {vendors.map((vendor) => <option key={vendor}>{vendor}</option>)}
                    </select>
                  </label>
                  <label className="grid gap-2 text-sm font-semibold">
                    Ticket status
                    <select
                      value={localStatuses[ticket.id] ?? ticket.status}
                      onChange={(event) => setLocalStatuses((current) => ({ ...current, [ticket.id]: event.target.value as ServiceTicketStatus }))}
                      className="h-11 rounded-full border border-[#E2E8F0] px-4"
                    >
                      {statuses.map((item) => <option key={item}>{item}</option>)}
                    </select>
                  </label>
                </CardContent>
              </Card>
            </motion.article>
          ))}
        </div>
      )}
    </div>
  );
}

function Summary({ label, value }: { label: string; value: number }) {
  return (
    <Card>
      <CardContent className="p-5">
        <p className="text-sm font-semibold text-[#64748B]">{label}</p>
        <p className="mt-2 text-2xl font-bold text-[#0F172A]">{value}</p>
      </CardContent>
    </Card>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] bg-[#F8FAFC] p-3">
      <p className="text-xs font-bold uppercase tracking-wide text-[#64748B]">{label}</p>
      <p className="mt-1 font-semibold text-[#0F172A]">{value}</p>
    </div>
  );
}
