// src/hooks/useResultVisualization.ts
import { useCallback, useEffect, useMemo, useReducer } from "react";
import { fetchGrid, fetchIterations, type Metric } from "../services/api";
import {
  initialResultVisState,
  resultVisReducer,
} from "../reducer/gridReducer";
import type { ResultVisState } from "../types/grid";
import { toNumber } from "../utils/gridTransform";
import { formatValue, Unit } from "../utils/formating";

function unitForMetric(metric: Metric): Unit {
  // your util expects: "temperature" | "pressure" | "kelvin"
  return metric;
}

export function useResultVisualization() {
  const [state, dispatch] = useReducer(resultVisReducer, initialResultVisState);

  // --- Data loading (with retry)
  const reload = useCallback(async () => {
    dispatch({ type: "LOAD_START" });

    try {
      const [gridRes, itRes] = await Promise.all([
        fetchGrid(),
        fetchIterations(),
      ]);
      dispatch({
        type: "LOAD_SUCCESS",
        payload: {
          baseGridByMetric: gridRes.grid,
          iterations: itRes.iterations,
        },
      });
    } catch (e) {
      dispatch({
        type: "LOAD_ERROR",
        payload: e instanceof Error ? e.message : "Unknown error",
      });
    }
  }, []);

  useEffect(() => {
    // initial load
    void reload();
  }, [reload]);

  // --- Playback interval (stops automatically at the end)
  useEffect(() => {
    if (!state.isPlaying) return;
    if (state.iterations.length === 0) return;

    const id = window.setInterval(() => {
      dispatch({ type: "NEXT" });
    }, state.speedMs);

    return () => window.clearInterval(id);
  }, [state.isPlaying, state.speedMs, state.iterations.length, state.step]);

  // --- Derived view model (keeps components dumb)
  const view = useMemo(() => {
    const metricLabels: Record<Metric, string> = {
      temperature: "temperature",
      pressure: "pressure",
      kelvin: "temperature 2",
    };

    const numericGrid = state.grid.map((row) => row.map((c) => c.num ?? 0));

    const unit = unitForMetric(state.metric);

    const getCellLabel = (
      row: number,
      col: number,
      raw: string | number | null
    ) => {
      if (raw === null) return `Row: ${row}, Col: ${col}, Value: —`;

      // If number -> format. If string already includes unit, keep it.
      if (typeof raw === "number") {
        const formatted = formatValue(raw, unit);
        return `Row: ${row}, Col: ${col}, Value: ${formatted ?? raw}`;
      }

      // If string like "48.0°C" keep as-is, but still robust if string is numeric.
      const n = toNumber(raw);
      const maybeFormatted = n !== null ? formatValue(n, unit) : raw;
      return `Row: ${row}, Col: ${col}, Value: ${maybeFormatted ?? raw}`;
    };

    return { metricLabels, numericGrid, getCellLabel };
  }, [state.grid, state.metric]);

  // --- Intent actions (nice for senior readability)
  const actions = useMemo(() => {
    return {
      reload,

      setMetric: (m: Metric) => dispatch({ type: "SET_METRIC", payload: m }),
      setGridSize: (n: number) =>
        dispatch({ type: "SET_GRID_SIZE", payload: n }),
      setSpeed: (ms: number) => dispatch({ type: "SET_SPEED", payload: ms }),

      play: () => dispatch({ type: "PLAY" }),
      pause: () => dispatch({ type: "PAUSE" }),
      reset: () => dispatch({ type: "RESET" }),

      next: () => dispatch({ type: "NEXT" }),
      prev: () => dispatch({ type: "PREV" }),
    };
  }, [reload]);

  return { state: state as ResultVisState, actions, view };
}
