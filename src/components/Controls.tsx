// src/components/Controls.tsx
import React from "react";

type Props = {
  isPlaying: boolean;
  step: number;

  onPlay: () => void;
  onPause: () => void;
  onReset: () => void;
  onNext: () => void;
  onPrev: () => void;

  speedMs: number;
  onSpeedChange: (ms: number) => void;

  gridSize: number;
  onGridSizeChange: (n: number) => void;
};

/**
 * Controls
 * Reusable playback and configuration controls for the grid visualization.
 * Exposes play/pause/step/reset controls and small inputs for speed and grid size.
 */
export const Controls: React.FC<Props> = ({
  isPlaying,
  step,
  onPlay,
  onPause,
  onReset,
  onNext,
  onPrev,
  speedMs,
  onSpeedChange,
  gridSize,
  onGridSizeChange,
}) => {
  return (
    <div
      style={{
        marginTop: 14,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: 12,
        padding: 10,
        borderRadius: 12,
        background: "#626262ff",
        flexWrap: "wrap",
      }}
    >
      <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
        <button onClick={onPrev}>Prev</button>

        {!isPlaying ? (
          <button onClick={onPlay}>Play</button>
        ) : (
          <button onClick={onPause}>Pause</button>
        )}

        <button onClick={onNext}>Next</button>
        <button onClick={onReset}>Reset</button>

        <div style={{ fontWeight: 800, marginLeft: 10 }}>Step: {step}</div>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
        <label style={{ fontSize: 12, opacity: 0.8 }}>Speed: {speedMs}ms</label>
        <input
          type="range"
          min={100}
          max={2000}
          step={50}
          value={speedMs}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
        />

        <label style={{ fontSize: 12, opacity: 0.8 }}>Grid size</label>
        <input
          type="number"
          min={2}
          max={200}
          value={gridSize}
          onChange={(e) => onGridSizeChange(Number(e.target.value))}
          style={{
            width: 72,
            padding: "6px 8px",
            borderRadius: 10,
            border: "1px solid #e5e7eb",
          }}
        />
      </div>
    </div>
  );
};
