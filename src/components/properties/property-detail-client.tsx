"use client";

import Link from "next/link";
import { useState } from "react";
import { Archive, Copy, Download, MessageCircle, Pencil, X } from "lucide-react";

import { ModuleHeader } from "@/components/crm/module-header";
import { StatusBadge } from "@/components/crm/status";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/formatters";
import type { Property } from "@/types/crm";

export function PropertyDetailClient({ property }: { property: Property }) {
  const [activeImage, setActiveImage] = useState(property.coverImage);
  const [lightbox, setLightbox] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [shared, setShared] = useState(false);
  const brochureName = `${property.title.replaceAll(" ", "-")}-${property.locality}.pdf`;

  return (
    <div className="space-y-6">
      <ModuleHeader
        eyebrow="Listing Detail"
        title={property.title}
        description={`${property.configuration} ${property.propertyType} in ${property.locality}, ready for agent-led client conversations.`}
      >
        <Button variant="secondary"><Pencil className="h-4 w-4" /> Edit</Button>
        <Button variant="secondary"><Copy className="h-4 w-4" /> Duplicate</Button>
        <Button variant="secondary" onClick={() => setShared(true)}><MessageCircle className="h-4 w-4" /> Share on WhatsApp</Button>
        <Button onClick={() => setDownloaded(true)}><Download className="h-4 w-4" /> Download Brochure PDF</Button>
      </ModuleHeader>

      {(downloaded || shared) ? (
        <div className="rounded-[18px] border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800">
          {downloaded ? `Mock brochure prepared as ${brochureName}.` : "WhatsApp share preview queued locally."}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <Card className="overflow-hidden">
          <button className="block w-full" onClick={() => setLightbox(true)}>
            <img src={activeImage} alt="" className="h-[280px] w-full object-cover sm:h-[420px]" />
          </button>
          <CardContent className="pt-5">
            <div className="grid grid-cols-4 gap-3">
              {property.gallery.map((image) => (
                <button key={image} onClick={() => setActiveImage(image)} className="overflow-hidden rounded-[16px] border border-[#E2E8F0]">
                  <img src={image} alt="" className="h-20 w-full object-cover" />
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-3">
              <CardTitle>Listing Snapshot</CardTitle>
              <StatusBadge value={property.status} />
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <Spec label="Rent" value={formatCurrency(property.rent)} />
              <Spec label="Deposit" value={formatCurrency(property.deposit)} />
              <Spec label="Area" value={`${property.areaSqFt.toLocaleString("en-IN")} sq ft`} />
              <Spec label="Floor" value={`${property.floor} of ${property.totalFloors}`} />
              <Spec label="Parking" value={property.parking} />
              <Spec label="Maintenance" value={property.maintenance} />
            </div>
            <div className="rounded-[18px] bg-[#F8FAFC] p-4">
              <p className="text-xs font-bold uppercase tracking-wide text-[#64748B]">Policies</p>
              <p className="mt-2 text-sm font-semibold">Bachelors: {property.bachelorsAllowed}</p>
              <p className="mt-1 text-sm font-semibold">Pets: {property.petsAllowed}</p>
              <p className="mt-1 text-sm font-semibold">Service charges: {property.serviceCharges}</p>
            </div>
            <Button variant="secondary" className="w-full">
              <Archive className="h-4 w-4" />
              Archive Property
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Card>
          <CardHeader><CardTitle>Amenities</CardTitle></CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {property.amenities.map((amenity) => <Badge key={amenity}>{amenity}</Badge>)}
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Owner Contact</CardTitle></CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p className="font-semibold">{property.ownerName}</p>
            <p className="text-[#64748B]">{property.ownerPhone}</p>
            <Button asChild variant="ghost" size="sm"><Link href="/owners">View owner profile</Link></Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Documents</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {property.documents.map((document) => (
              <div key={document} className="rounded-[14px] border border-[#E2E8F0] px-3 py-2 text-sm font-semibold">{document}</div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Brochure Preview Contents</CardTitle></CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          {["Interspace watermark", "Hero image and gallery", "Key specifications table", "Pricing, policies, contact footer"].map((item) => (
            <div key={item} className="rounded-[16px] bg-[#F8FAFC] p-4 text-sm font-semibold text-[#0F172A]">{item}</div>
          ))}
        </CardContent>
      </Card>

      {lightbox ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-[#0F172A]/85 p-4">
          <Button variant="secondary" size="icon" className="absolute right-4 top-4" onClick={() => setLightbox(false)} aria-label="Close gallery">
            <X className="h-4 w-4" />
          </Button>
          <img src={activeImage} alt="" className="max-h-[86vh] w-full max-w-5xl rounded-[24px] object-contain" />
        </div>
      ) : null}
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] border border-[#E2E8F0] p-3">
      <p className="text-xs font-bold uppercase tracking-wide text-[#64748B]">{label}</p>
      <p className="mt-1 font-semibold">{value}</p>
    </div>
  );
}
