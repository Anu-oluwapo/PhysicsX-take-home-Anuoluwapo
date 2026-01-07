// src/components/Grid/GridCell.tsx
import React from "react";
import type { ScaleSequential } from "d3-scale";
import type { Cell } from "../types/grid";

type Props = {
  row: number;
  col: number;
  cell: Cell;
  colorScale: ScaleSequential<string>;
  getCellLabel: (
    row: number,
    col: number,
    raw: string | number | null
  ) => string;
};

/**
 * GridCell
 * Small presentational cell used by the Grid component.
 * - Shows a colour based on `cell.num` using the provided colorScale.
 * - Uses the `title` attribute to provide a simple tooltip (row/col/value)
 * - Memoized to avoid re-renders when props are unchanged for performance.
 */
export const GridCell: React.FC<Props> = React.memo(
  ({ row, col, cell, colorScale, getCellLabel }) => {
    // If there is a numeric value, map it to a color, otherwise use a light grey.
    const bg = cell.num !== null ? colorScale(cell.num) : "#e5e7eb";

    return (
      <div
        // title provides a native tooltip for quick inspection
        title={getCellLabel(row, col, cell.raw)}
        style={{
          height: 56,
          borderRadius: 8,
          background: bg,
          border: "1px solid rgba(0,0,0,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontWeight: 700,
          fontSize: 14,
          userSelect: "none",
        }}
      >
        {/* Keep cell text concise for clarity in dense grids */}
        {cell.raw === null
          ? "—"
          : typeof cell.raw === "string"
          ? cell.raw
          : String(cell.raw)}
      </div>
    );
  }
);

GridCell.displayName = "GridCell";
