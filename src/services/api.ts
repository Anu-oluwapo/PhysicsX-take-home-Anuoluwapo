// src/services/api.ts
export type Metric = "temperature" | "pressure" | "kelvin";

// /api/grid returns: { grid: { temperature: string[][], pressure: string[][], kelvin: string[][] } }
export type GridResponse = {
  grid: Record<Metric, (string | number)[][]>;
};

// Each iteration cell is: [row, col, { temperature: "48.0°C", pressure: "0.5 bar", kelvin: "1986.03K" }]
export type IterationCell = [
  row: number,
  col: number,
  values: Record<Metric, string | number>
];

export type Iteration = {
  step: number;
  values: IterationCell[];
};

export type IterationsResponse = {
  iterations: Iteration[];
};

const API_BASE = "http://localhost:5001/api";

async function requestJson<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Request failed: ${path} (${res.status})`);
  }

  return (await res.json()) as T;
}

export function fetchGrid(): Promise<GridResponse> {
  return requestJson<GridResponse>("/grid");
}

export function fetchIterations(): Promise<IterationsResponse> {
  return requestJson<IterationsResponse>("/iterations");
}
