// src/components/Grid/Grid.tsx
import React from "react";
import type { ScaleSequential } from "d3-scale";
import type { Cell } from "../types/grid";
import { GridCell } from "./GridCell";

type Props = {
  grid: Cell[][];
  gridSize: number;
  colorScale: ScaleSequential<string>;
  getCellLabel: (
    row: number,
    col: number,
    raw: string | number | null
  ) => string;
};

/** * Grid * Presentation component that renders a 2D grid of cells. * -
        Renders a grid based on the provided cell data. * - Uses a color scale
        for visual representation of cell values. * - Memoizes to optimize
        performance during re-renders. */

export const Grid: React.FC<Props> = React.memo(
  ({ grid, gridSize, colorScale, getCellLabel }) => {
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${gridSize}, 72px)`,
          gap: 2,
          padding: 8,
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          marginTop: 14,
          overflow: "auto",
          maxWidth: "100%",
        }}
      >
        {grid.map((row, r) =>
          row.map((cell, c) => (
            <GridCell
              key={`${r}-${c}`}
              row={r}
              col={c}
              cell={cell}
              colorScale={colorScale}
              getCellLabel={getCellLabel}
            />
          ))
        )}
      </div>
    );
  }
);

Grid.displayName = "Grid";
