import { useMemo, useState } from "react";
import { MachineEfficiency } from "../api";

export default function MachinePerformanceTable({ data }: { readonly data: readonly MachineEfficiency[] }) {
  const [asc, setAsc] = useState(true);

  const rows = useMemo(() => {
    return [...data].sort((a, b) =>
      asc ? a.avg_time_per_unit - b.avg_time_per_unit : b.avg_time_per_unit - a.avg_time_per_unit
    );
  }, [data, asc]);

  return (
    <>
      <button className="btn" onClick={() => setAsc((v) => !v)}>
        Sort by Efficiency {asc ? "▲" : "▼"}
      </button>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Machine ID</th>
              <th>Orders Processed</th>
              <th>Total Completed</th>
              <th>Total Hours</th>
              <th>Avg Time / Unit (h)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.machine_id}>
                <td>{r.machine_id}</td>
                <td>{r.num_orders}</td>
                <td>{r.total_completed}</td>
                <td>{r.total_hours.toFixed(2)}</td>
                <td>{r.avg_time_per_unit.toFixed(3)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
