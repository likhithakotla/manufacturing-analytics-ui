type Props = {
  readonly totalOrdersProcessed: number;
  readonly overallCompletionRate: number;
  readonly activeFamilies: number;
  readonly totalUnitsCompleted: number;
};

export default function SummaryCards({
  totalOrdersProcessed,
  overallCompletionRate,
  activeFamilies,
  totalUnitsCompleted,
}: Props) {
  const items = [
    { label: "Total Orders Processed", value: totalOrdersProcessed.toLocaleString() },
    { label: "Overall Completion Rate", value: `${overallCompletionRate}%` },
    { label: "Active Product Families", value: activeFamilies },
    { label: "Total Units Completed", value: totalUnitsCompleted.toLocaleString() },
  ];

  return (
    <div className="cards">
      {items.map((it) => (
        <div className="card kpi" key={it.label}>
          <div className="kpi-label">{it.label}</div>
          <div className="kpi-value">{it.value}</div>
        </div>
      ))}
    </div>
  );
}
