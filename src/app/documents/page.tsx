"use client";

import { useMemo, useState } from "react";
import { Download, Eye, FileText } from "lucide-react";

import { SearchFilterBar } from "@/components/crm/filters";
import { ModuleHeader } from "@/components/crm/module-header";
import { StatusBadge } from "@/components/crm/status";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { documents } from "@/data/crm";

const all = "All";

export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState(all);
  const [preview, setPreview] = useState<string | null>(null);
  const filteredDocuments = useMemo(() => documents.filter((document) => {
    const text = `${document.name} ${document.owner} ${document.property}`.toLowerCase();
    return text.includes(search.toLowerCase()) && (category === all || document.category === category);
  }), [category, search]);

  return (
    <div className="space-y-6">
      <ModuleHeader eyebrow="Document Vault" title="Document Management" description="Agreements, KYC documents, property papers, invoices, and receipts with local preview states.">
        <Button><FileText className="h-4 w-4" /> Upload Document</Button>
      </ModuleHeader>
      <SearchFilterBar search={search} onSearchChange={setSearch} filters={[{ label: "Category", value: category, options: [all, "Agreement", "KYC Document", "Property Paper", "Invoice", "Receipt"], onChange: setCategory }]} />
      <Card>
        <CardContent className="grid gap-3 p-4">
          {filteredDocuments.map((document) => (
            <div key={document.id} className="grid gap-3 rounded-[18px] border border-[#E2E8F0] bg-white p-4 lg:grid-cols-[1.2fr_0.7fr_0.7fr_auto] lg:items-center">
              <div>
                <p className="font-bold">{document.name}</p>
                <p className="mt-1 text-sm text-[#64748B]">{document.category} / {document.size}</p>
              </div>
              <p className="text-sm text-[#64748B]">{document.property}<br />{document.owner}</p>
              <StatusBadge value={document.status} />
              <div className="flex gap-2">
                <Button variant="secondary" size="sm" onClick={() => setPreview(document.name)}><Eye className="h-4 w-4" /> Preview</Button>
                <Button variant="ghost" size="sm"><Download className="h-4 w-4" /> Download</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
      {preview ? (
        <Card className="border-blue-200 bg-blue-50">
          <CardContent className="flex flex-col gap-3 p-4 text-sm font-semibold text-blue-800 sm:flex-row sm:items-center sm:justify-between">
            Preview opened locally for {preview}. No real file access or upload is performed.
            <Button variant="secondary" size="sm" onClick={() => setPreview(null)}>Close Preview</Button>
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
