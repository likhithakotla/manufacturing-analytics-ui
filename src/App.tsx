import { useEffect, useMemo, useState } from "react";
import "./styles.css";
import {
  fetchSummary,
  fetchEfficiency,
  fetchTimeline,
  ProductSummary,
  MachineEfficiency,
  TimelinePoint,
} from "./api";
import SummaryCards from "./components/SummaryCards";
import ProductionEfficiencyChart from "./components/ProductionEfficiencyChart";
import MachinePerformanceTable from "./components/MachinePerformanceTable";
import DailyProductionTrend from "./components/DailyProductionTrend";

export default function App() {
  const [summary, setSummary] = useState<ProductSummary[]>([]);
  const [eff, setEff] = useState<MachineEfficiency[]>([]);
  const [timeline, setTimeline] = useState<TimelinePoint[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchSummary(), fetchEfficiency(), fetchTimeline()])
      .then(([s, e, t]) => {
        setSummary(s);
        setEff(e);
        setTimeline(t);
      })
      .catch((err) => setError(err?.message ?? "Failed to load data"))
      .finally(() => setLoading(false));
  }, []);

  const cards = useMemo(() => {
    const totalOrdersProcessed = summary.reduce((acc, r) => acc + r.total_orders, 0);
    const totalUnitsCompleted = summary.reduce((acc, r) => acc + r.total_completed, 0);
    const activeFamilies = summary.length;
    const overallCompletionRate = totalOrdersProcessed
      ? Number(((totalUnitsCompleted / totalOrdersProcessed) * 100).toFixed(2))
      : 0;

    return { totalOrdersProcessed, totalUnitsCompleted, activeFamilies, overallCompletionRate };
  }, [summary]);

  if (loading) return <div className="container">Loading…</div>;
  if (error) return <div className="container error">Error: {error}</div>;

  return (
    <div className="container">
      <h1>Manufacturing Production Dashboard</h1>

      <SummaryCards
        totalOrdersProcessed={cards.totalOrdersProcessed}
        overallCompletionRate={cards.overallCompletionRate}
        activeFamilies={cards.activeFamilies}
        totalUnitsCompleted={cards.totalUnitsCompleted}
      />

      <div className="grid">
        <div className="card">
          <h2>Production Efficiency (by Product Family)</h2>
          <ProductionEfficiencyChart data={summary} />
        </div>

        <div className="card">
          <h2>Daily Production Trend (Last 7 Days)</h2>
          <DailyProductionTrend data={timeline} />
        </div>
      </div>

      <div className="card">
        <h2>Machine Performance</h2>
        <MachinePerformanceTable data={eff} />
        <small>Sorted by efficiency (best = lowest avg time per unit).</small>
      </div>
    </div>
  );
}
