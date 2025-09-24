import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import { ProductSummary } from "../api";

// Define fixed colors for each product family
const FAMILY_COLORS: Record<string, string> = {
  SR: "#3498db",   // Blue
  HSR: "#e67e22",  // Orange
  SHS: "#27ae60",  // Green
  HDR: "#9b59b6",  // Purple
  SHW: "#f1c40f",  // Yellow
  HRW: "#e74c3c",  // Red
};

export default function ProductionEfficiencyChart({
  data,
}: {
  readonly data: readonly ProductSummary[];
}) {
  const chartData = data.map((d) => ({
    product_family: d.product_family,
    completion_rate: d.completion_rate,
  }));

  return (
    <div style={{ width: "100%", height: 320 }}>
      <ResponsiveContainer>
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="product_family" />
          <YAxis unit="%" />
          <Tooltip />
          <Bar dataKey="completion_rate">
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={FAMILY_COLORS[entry.product_family] || "#95a5a6"} // fallback grey
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
