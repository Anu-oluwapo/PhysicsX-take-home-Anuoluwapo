import { describe, it, expect } from "vitest";
import { applyIterationToGrid, buildGridFromBase } from "./gridTransform";
import type { Iteration, Metric } from "../services/api";

describe("gridTransform", () => {
  it("buildGridFromBase pads to target size using fallback value", () => {
    const base = [[10]];
    const grid = buildGridFromBase(base, 9);

    expect(grid).toHaveLength(9);
    expect(grid[0]).toHaveLength(9);
    expect(grid[2][2].raw).toBe(10);
  });

  it("applyIterationToGrid updates only targeted cell for selected metric", () => {
    const base = [
      [0, 0],
      [0, 0],
    ];
    const metric: Metric = "temperature";
    const grid = buildGridFromBase(base, 2);

    const iteration: Iteration = {
      step: 1,
      values: [
        [1, 0, { temperature: "48.0°C", pressure: "0.5 bar", kelvin: "300K" }],
      ],
    };

    const next = applyIterationToGrid(grid, iteration, metric);

    expect(next[1][0].raw).toBe("48.0°C");
    expect(next[1][0].num).toBe(48);
    // unchanged cell stays as fallback/raw from base
    expect(next[0][0].raw).toBe(0);
  });
});
