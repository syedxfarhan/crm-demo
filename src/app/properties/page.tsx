"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Building2, Download, Grid2X2, Table2 } from "lucide-react";

import { SearchFilterBar } from "@/components/crm/filters";
import { ModuleHeader } from "@/components/crm/module-header";
import { StatusBadge } from "@/components/crm/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { properties } from "@/data/crm";
import { formatCurrency } from "@/lib/formatters";

const all = "All";

export default function PropertiesPage() {
  const [search, setSearch] = useState("");
  const [locality, setLocality] = useState(all);
  const [status, setStatus] = useState(all);
  const [view, setView] = useState("Grid");

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const haystack = `${property.title} ${property.locality} ${property.configuration} ${property.ownerName}`.toLowerCase();
      return (
        haystack.includes(search.toLowerCase()) &&
        (locality === all || property.locality === locality) &&
        (status === all || property.status === status)
      );
    });
  }, [locality, search, status]);

  return (
    <div className="space-y-6">
      <ModuleHeader
        eyebrow="Inventory"
        title="Property Inventory"
        description="Premium rental and sales listings with owner context, pricing, availability, media, and documents."
      >
        <Button variant="secondary">
          <Download className="h-4 w-4" />
          Export
        </Button>
        <Button>
          <Building2 className="h-4 w-4" />
          Add Property
        </Button>
      </ModuleHeader>

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        view={view}
        onViewChange={setView}
        views={["Grid", "Table"]}
        filters={[
          { label: "Locality", value: locality, options: [all, "Koramangala", "Indiranagar"], onChange: setLocality },
          { label: "Status", value: status, options: [all, "Available", "Visit Scheduled", "Under Negotiation", "Closed"], onChange: setStatus },
        ]}
      />

      {view === "Grid" ? (
        <div className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3">
          {filteredProperties.map((property) => (
            <Card key={property.id} className="overflow-hidden">
              <Link href={`/properties/${property.slug}`} className="block">
                <img src={property.coverImage} alt="" className="h-56 w-full object-cover" />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-xl font-bold tracking-[-0.03em] text-[#0F172A]">{property.title}</h2>
                      <p className="mt-1 text-sm text-[#64748B]">{property.locality} / {property.configuration} / {property.areaSqFt.toLocaleString("en-IN")} sq ft</p>
                    </div>
                    <StatusBadge value={property.status} />
                  </div>
                  <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                    <Metric label="Rent" value={formatCurrency(property.rent)} />
                    <Metric label="Deposit" value={formatCurrency(property.deposit)} />
                    <Metric label="Owner" value={property.ownerName} />
                    <Metric label="Parking" value={property.parking} />
                  </div>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {property.amenities.slice(0, 4).map((amenity) => <Badge key={amenity}>{amenity}</Badge>)}
                  </div>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[980px] text-left text-sm">
                <thead className="border-b border-[#E2E8F0] text-xs uppercase tracking-wide text-[#64748B]">
                  <tr>
                    {["Property", "Rent", "Deposit", "Owner", "Policies", "Status", ""].map((heading) => (
                      <th key={heading} className="px-5 py-4 font-bold">{heading}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {filteredProperties.map((property) => (
                    <tr key={property.id} className="hover:bg-[#F8FAFC]">
                      <td className="px-5 py-4">
                        <p className="font-semibold">{property.title}</p>
                        <p className="text-xs text-[#64748B]">{property.locality} / {property.configuration} / {property.floor}</p>
                      </td>
                      <td className="px-5 py-4 font-semibold">{formatCurrency(property.rent)}</td>
                      <td className="px-5 py-4">{formatCurrency(property.deposit)}</td>
                      <td className="px-5 py-4">{property.ownerName}</td>
                      <td className="px-5 py-4 text-[#64748B]">Bachelors: {property.bachelorsAllowed}; Pets: {property.petsAllowed}</td>
                      <td className="px-5 py-4"><StatusBadge value={property.status} /></td>
                      <td className="px-5 py-4 text-right"><Button asChild variant="ghost" size="sm"><Link href={`/properties/${property.slug}`}>Open</Link></Button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="grid gap-3 p-4 lg:hidden">
              {filteredProperties.map((property) => (
                <Link key={property.id} href={`/properties/${property.slug}`} className="rounded-[18px] border border-[#E2E8F0] bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-3">
                    <img src={property.coverImage} alt="" className="h-16 w-16 rounded-2xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold">{property.title}</p>
                      <p className="text-sm text-[#64748B]">{formatCurrency(property.rent)} / {property.locality}</p>
                    </div>
                    <StatusBadge value={property.status} />
                  </div>
                </Link>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center gap-2 rounded-[22px] border border-dashed border-[#CBD5E1] bg-white/70 p-4 text-sm font-semibold text-[#64748B]">
        {view === "Grid" ? <Grid2X2 className="h-4 w-4" /> : <Table2 className="h-4 w-4" />}
        Map view is marked future for the MVP.
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] bg-[#F8FAFC] p-3">
      <p className="text-xs font-bold uppercase tracking-wide text-[#64748B]">{label}</p>
      <p className="mt-1 font-semibold text-[#0F172A]">{value}</p>
    </div>
  );
}
