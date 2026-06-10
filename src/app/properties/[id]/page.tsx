import { notFound } from "next/navigation";

import { PropertyDetailClient } from "@/components/properties/property-detail-client";
import { properties } from "@/data/crm";

export default async function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const property = properties.find((item) => item.slug === id || item.id === id);

  if (!property) {
    notFound();
  }

  return <PropertyDetailClient property={property} />;
}
