// src/reducer/resultVisReducer.ts
import type { ResultVisAction, ResultVisState } from "../types/grid";
import {
  clamp,
  buildGridFromBase,
  applyIterationToGrid,
  computeGridAtStep,
} from "../utils/gridTransform";

const DEFAULT_GRID_SIZE = 10;
const DEFAULT_SPEED_MS = 450;

export const initialResultVisState: ResultVisState = {
  loading: true,
  error: null,

  metric: "temperature",
  gridSize: DEFAULT_GRID_SIZE,

  baseGridByMetric: null,
  iterations: [],

  step: 0,
  isPlaying: false,
  speedMs: DEFAULT_SPEED_MS,

  grid: Array.from({ length: DEFAULT_GRID_SIZE }, () =>
    Array.from({ length: DEFAULT_GRID_SIZE }, () => ({ raw: null, num: null }))
  ),
};

export function resultVisReducer(
  state: ResultVisState,
  action: ResultVisAction
): ResultVisState {
  switch (action.type) {
    case "LOAD_START":
      return { ...state, loading: true, error: null };

    case "LOAD_SUCCESS": {
      const { baseGridByMetric, iterations } = action.payload;
      const baseRaw = baseGridByMetric[state.metric] ?? [];

      return {
        ...state,
        loading: false,
        error: null,
        baseGridByMetric,
        iterations,
        step: 0,
        isPlaying: false,
        grid: buildGridFromBase(baseRaw, state.gridSize),
      };
    }

    case "LOAD_ERROR":
      return { ...state, loading: false, error: action.payload };

    case "SET_METRIC": {
      const metric = action.payload;
      if (!state.baseGridByMetric) return { ...state, metric };

      const baseRaw = state.baseGridByMetric[metric] ?? [];
      return {
        ...state,
        metric,
        step: 0,
        isPlaying: false,
        grid: buildGridFromBase(baseRaw, state.gridSize),
      };
    }

    case "SET_GRID_SIZE": {
      const gridSize = clamp(action.payload, 2, 200);
      if (!state.baseGridByMetric) return { ...state, gridSize };

      const baseRaw = state.baseGridByMetric[state.metric] ?? [];
      return {
        ...state,
        gridSize,
        step: 0,
        isPlaying: false,
        grid: buildGridFromBase(baseRaw, gridSize),
      };
    }

    case "SET_SPEED":
      return { ...state, speedMs: clamp(action.payload, 100, 2000) };

    case "PLAY":
      return { ...state, isPlaying: true };

    case "PAUSE":
      return { ...state, isPlaying: false };

    case "RESET": {
      if (!state.baseGridByMetric) return state;
      const baseRaw = state.baseGridByMetric[state.metric] ?? [];
      return {
        ...state,
        step: 0,
        isPlaying: false,
        grid: buildGridFromBase(baseRaw, state.gridSize),
      };
    }

    case "NEXT": {
      if (!state.baseGridByMetric) return state;
      const nextStep = state.step + 1;

      if (nextStep >= state.iterations.length) {
        return { ...state, isPlaying: false };
      }

      // Incremental update forward (fast path)
      return {
        ...state,
        step: nextStep,
        grid: applyIterationToGrid(
          state.grid,
          state.iterations[nextStep],
          state.metric
        ),
      };
    }

    case "PREV": {
      if (!state.baseGridByMetric) return state;
      const prevStep = Math.max(0, state.step - 1);
      const baseRaw = state.baseGridByMetric[state.metric] ?? [];

      // Backwards recompute (simple + correct)
      return {
        ...state,
        step: prevStep,
        isPlaying: false,
        grid: computeGridAtStep(
          baseRaw,
          state.iterations,
          state.metric,
          state.gridSize,
          prevStep
        ),
      };
    }

    default:
      return state;
  }
}
