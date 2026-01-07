// src/utils/gridTransform.ts
import type { Metric, Iteration } from "../services/api";
import type { Cell } from "../types/grid";

export function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function toNumber(value: string | number | null): number | null {
  if (value === null) return null;
  if (typeof value === "number") return value;
  const parsed = Number.parseFloat(value); // handles "48.0°C", "1986.03K", "0.5 bar"
  return Number.isFinite(parsed) ? parsed : null;
}

export function makeEmptyCells(size: number, fill: Cell): Cell[][] {
  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => ({ ...fill }))
  );
}

/**
 * Build a Cell[][] from a raw grid.
 * Pads/clips to target size. Uses first cell as fallback for padding (matches the demo-like look).
 */
export function buildGridFromBase(
  baseGridRaw: (string | number)[][],
  targetSize: number
): Cell[][] {
  const srcRows = baseGridRaw.length;
  const srcCols = baseGridRaw[0]?.length ?? 0;

  const fallbackRaw: string | number | null = baseGridRaw?.[0]?.[0] ?? null;
  const fallback: Cell = { raw: fallbackRaw, num: toNumber(fallbackRaw) };

  const grid = makeEmptyCells(targetSize, fallback);

  for (let r = 0; r < targetSize; r++) {
    for (let c = 0; c < targetSize; c++) {
      const raw = r < srcRows && c < srcCols ? baseGridRaw[r][c] : fallbackRaw;
      grid[r][c] = { raw, num: toNumber(raw) };
    }
  }

  return grid;
}

// Note: gridTransform contains small, focused helpers used to convert
// between raw API payloads and the `Cell[][]` structure used for rendering.
// Keeping these pure makes testing and reasoning about state easy.

/**
 * Apply one iteration diff to an existing grid for the selected metric.
 * Returns a new grid (immutable update).
 */
export function applyIterationToGrid(
  grid: Cell[][],
  iteration: Iteration,
  metric: Metric
): Cell[][] {
  const next = grid.map((row) => row.slice());

  for (const [r, c, valuesObj] of iteration.values) {
    if (!next[r] || next[r][c] === undefined) continue;

    const raw = valuesObj[metric] ?? null;
    next[r][c] = { raw, num: toNumber(raw) };
  }

  return next;
}

/**
 * If you need to go backwards (PREV) or jump, recompute from base + apply diffs up to step.
 * For 10x10 this is fast; for huge grids you’d add caching/checkpoints later.
 */
export function computeGridAtStep(
  baseGridRaw: (string | number)[][],
  iterations: Iteration[],
  metric: Metric,
  gridSize: number,
  step: number
): Cell[][] {
  let grid = buildGridFromBase(baseGridRaw, gridSize);
  const capped = Math.min(step, iterations.length - 1);

  for (let i = 1; i <= capped; i++) {
    grid = applyIterationToGrid(grid, iterations[i], metric);
  }

  return grid;
}
