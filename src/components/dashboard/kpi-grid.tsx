import { dashboardKpis } from "@/data/dashboard";
import { KpiCard } from "@/components/dashboard/kpi-card";

export function KpiGrid() {
  return (
    <section aria-label="Dashboard KPIs" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
      {dashboardKpis.map((metric) => (
        <KpiCard key={metric.label} metric={metric} />
      ))}
    </section>
  );
}
