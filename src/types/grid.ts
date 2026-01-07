// src/types/resultVis.ts
import type { Metric, Iteration } from "../services/api";

export type Cell = {
  raw: string | number | null;
  num: number | null;
};

export type ResultVisState = {
  loading: boolean;
  error: string | null;

  metric: Metric;
  gridSize: number;

  // raw data from API
  baseGridByMetric: Record<Metric, (string | number)[][]> | null;
  iterations: Iteration[];

  // playback
  step: number; // 0..iterations.length-1
  isPlaying: boolean;
  speedMs: number;

  // derived render grid for current metric
  grid: Cell[][];
};

export type ResultVisAction =
  | { type: "LOAD_START" }
  | {
      type: "LOAD_SUCCESS";
      payload: {
        baseGridByMetric: Record<Metric, (string | number)[][]>;
        iterations: Iteration[];
      };
    }
  | { type: "LOAD_ERROR"; payload: string }
  | { type: "SET_METRIC"; payload: Metric }
  | { type: "SET_GRID_SIZE"; payload: number }
  | { type: "SET_SPEED"; payload: number }
  | { type: "PLAY" }
  | { type: "PAUSE" }
  | { type: "RESET" }
  | { type: "NEXT" }
  | { type: "PREV" };
