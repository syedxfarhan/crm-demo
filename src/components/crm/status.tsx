import { Badge } from "@/components/ui/badge";

export function StatusBadge({ value }: { value: string }) {
  const tone =
    value.includes("Won") || value.includes("Received") || value.includes("Verified") || value === "Available" || value === "Completed" || value === "Closed"
      ? "emerald"
      : value.includes("Pending") || value.includes("Negotiation") || value.includes("Visit")
        ? "amber"
        : value.includes("Action") || value.includes("Lost")
          ? "red"
          : value.includes("High")
            ? "blue"
            : "slate";

  return <Badge tone={tone}>{value}</Badge>;
}
