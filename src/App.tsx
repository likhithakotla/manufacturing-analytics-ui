import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useEffect, useState } from "react";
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
import "./styles.css";

export default function App() {
  const [summary, setSummary] = useState<ProductSummary[]>([]);
  const [eff, setEff] = useState<MachineEfficiency[]>([]);
  const [timeline, setTimeline] = useState<TimelinePoint[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchSummary(), fetchEfficiency(), fetchTimeline()])
      .then(([s, e, t]) => {
        setSummary(s);
        setEff(e);
        setTimeline(t);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="container">Loading…</div>;

  return (
    <Router>
      <div className="container">
        <h1>Manufacturing Analytics</h1>

        {/* Navigation */}
        <nav className="nav">
          <Link to="/summary">Summary</Link>
          <Link to="/efficiency">Machine Performance</Link>
          <Link to="/timeline">Production Trend</Link>
          <Link to="/production-efficiency">Production Efficiency</Link>
        </nav>

        <Routes>
          {/* ✅ Summary Page */}
          <Route
            path="/summary"
            element={
              <div>
                <h2>Summary Analytics</h2>
                <SummaryCards
                  totalOrdersProcessed={summary.reduce((a, r) => a + r.total_orders, 0)}
                  overallCompletionRate={
                    summary.reduce((a, r) => a + r.total_completed, 0) /
                    summary.reduce((a, r) => a + r.total_orders, 0) *
                    100
                  }
                  activeFamilies={summary.length}
                  totalUnitsCompleted={summary.reduce((a, r) => a + r.total_completed, 0)}
                />
              </div>
            }
          />

          {/* ✅ Efficiency Page */}
          <Route
            path="/efficiency"
            element={
              <div>
                <h2>Machine Performance</h2>
                <MachinePerformanceTable data={eff} />
              </div>
            }
          />

          {/* ✅ Timeline Page */}
          <Route
            path="/timeline"
            element={
              <div>
                <h2>Daily Production Trend (Last 7 Days)</h2>
                <DailyProductionTrend data={timeline} />
              </div>
            }
          />

          {/* ✅ Production Efficiency Page (renamed + only chart) */}
          <Route
            path="/production-efficiency"
            element={
              <div>
                <h2>Production Efficiency (by Product Family)</h2>
                <ProductionEfficiencyChart data={summary} />
              </div>
            }
          />

          {/* Default route */}
          <Route path="/" element={<div>Select a section above</div>} />
        </Routes>
      </div>
    </Router>
  );
}
