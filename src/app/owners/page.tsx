"use client";

import { useMemo, useState } from "react";
import { Home, ShieldCheck, X } from "lucide-react";

import { SearchFilterBar } from "@/components/crm/filters";
import { ModuleHeader } from "@/components/crm/module-header";
import { StatusBadge } from "@/components/crm/status";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { owners } from "@/data/crm";
import type { Owner } from "@/types/crm";

export default function OwnersPage() {
  const [search, setSearch] = useState("");
  const [selectedOwner, setSelectedOwner] = useState<Owner | null>(owners[0]);
  const filteredOwners = useMemo(() => owners.filter((owner) => `${owner.name} ${owner.location} ${owner.propertiesOwned.join(" ")}`.toLowerCase().includes(search.toLowerCase())), [search]);

  return (
    <div className="space-y-6">
      <ModuleHeader eyebrow="Owner Network" title="Owner Management" description="Owner profiles with linked properties, agreement status, and policy notes.">
        <Button><ShieldCheck className="h-4 w-4" /> Add Owner</Button>
      </ModuleHeader>
      <SearchFilterBar search={search} onSearchChange={setSearch} />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredOwners.map((owner) => (
          <Card key={owner.id}>
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold tracking-[-0.03em]">{owner.name}</h2>
                  <p className="mt-1 text-sm text-[#64748B]">{owner.phone} / {owner.location}</p>
                </div>
                <Home className="h-5 w-5 text-[#2563EB]" />
              </div>
              <div className="mt-5 space-y-2">
                {owner.propertiesOwned.map((property) => (
                  <div key={property} className="rounded-[16px] border border-[#E2E8F0] px-3 py-2 text-sm font-semibold">{property}</div>
                ))}
              </div>
              <p className="mt-4 line-clamp-3 text-sm leading-6 text-[#64748B]">{owner.notes}</p>
              <Button variant="secondary" className="mt-5 w-full" onClick={() => setSelectedOwner(owner)}>View Profile</Button>
            </CardContent>
          </Card>
        ))}
      </div>
      {selectedOwner ? <OwnerDrawer owner={selectedOwner} onClose={() => setSelectedOwner(null)} /> : null}
    </div>
  );
}

function OwnerDrawer({ owner, onClose }: { owner: Owner; onClose: () => void }) {
  return (
    <aside className="fixed inset-y-0 right-0 z-50 w-full max-w-[430px] overflow-y-auto border-l border-[#E2E8F0] bg-white p-5 shadow-2xl">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-[-0.03em]">{owner.name}</h2>
          <p className="mt-1 text-sm text-[#64748B]">{owner.email}</p>
        </div>
        <Button variant="secondary" size="icon" onClick={onClose} aria-label="Close owner"><X className="h-4 w-4" /></Button>
      </div>
      <div className="mt-6 space-y-4">
        <Info label="Phone" value={owner.phone} />
        <Info label="Location" value={owner.location} />
        <div className="rounded-[18px] border border-[#E2E8F0] p-4">
          <p className="text-xs font-bold uppercase tracking-wide text-[#64748B]">Agreements</p>
          <div className="mt-3 space-y-2">
            {owner.agreements.map((agreement) => (
              <div key={agreement.name} className="flex items-center justify-between gap-3 rounded-[14px] bg-[#F8FAFC] p-3">
                <span className="text-sm font-semibold">{agreement.name}</span>
                <StatusBadge value={agreement.status} />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[18px] bg-[#F8FAFC] p-4 text-sm leading-6 text-[#0F172A]">{owner.notes}</div>
      </div>
    </aside>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return <div className="rounded-[18px] border border-[#E2E8F0] p-4"><p className="text-xs font-bold uppercase tracking-wide text-[#64748B]">{label}</p><p className="mt-1 font-semibold">{value}</p></div>;
}
