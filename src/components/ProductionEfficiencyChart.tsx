import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { ProductSummary } from "../api";

export default function ProductionEfficiencyChart({ data }: { readonly data: readonly ProductSummary[] }) {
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
          <Bar dataKey="completion_rate" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
