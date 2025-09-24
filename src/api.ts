import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

export type ProductSummary = {
  product_family: string;
  total_orders: number;
  total_completed: number;
  completion_rate: number;
};

export type MachineEfficiency = {
  machine_id: string;
  total_hours: number;
  total_completed: number;
  num_orders: number;
  avg_time_per_unit: number;
};

export type TimelinePoint = {
  date: string;
  total_completed: number;
};

export async function fetchSummary() {
  const { data } = await axios.get<ProductSummary[]>(`${API_BASE}/api/summary`);
  return data;
}

export async function fetchEfficiency() {
  const { data } = await axios.get<MachineEfficiency[]>(`${API_BASE}/api/efficiency`);
  return data;
}

export async function fetchTimeline() {
  const { data } = await axios.get<TimelinePoint[]>(`${API_BASE}/api/timeline`);
  return data.map((d) => ({ ...d, date: String(d.date) }));
}
