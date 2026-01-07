// src/components/MetricTabs.tsx
import React from "react";
import type { Metric } from "../services/api";

type Props = {
  active: Metric;
  onChange: (m: Metric) => void;
  labels: Record<Metric, string>;
};

export const MetricTabs: React.FC<Props> = ({ active, onChange, labels }) => {
  const metrics: Metric[] = ["temperature", "pressure", "kelvin"];
  // Simple tab-like control to switch the currently visualised metric
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      {metrics.map((m) => (
        <button
          key={m}
          onClick={() => onChange(m)}
          style={{
            padding: "8px 12px",
            borderRadius: 10,
            border: active === m ? "2px solid #ffffffff" : "1px solid #e5e7eb",
            background: active === m ? "#000000ff" : "#5c5c5cff",
            cursor: "pointer",
            justifyContent: "center",
            display: "flex",
            width: "100%",
            fontWeight: 700,
          }}
        >
          {labels[m]}
        </button>
      ))}
    </div>
  );
};
