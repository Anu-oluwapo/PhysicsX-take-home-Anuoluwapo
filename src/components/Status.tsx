// src/components/Status.tsx
import React from "react";

type Props = {
  loading: boolean;
  error: string | null;
  onRetry: () => void;
};

export const Status: React.FC<Props> = ({ loading, error, onRetry }) => {
  if (loading) return <p>Loading results…</p>;

  if (error) {
    return (
      <div style={{ padding: 12, borderRadius: 12, background: "#fee2e2" }}>
        <p style={{ margin: 0, color: "#991b1b", fontWeight: 700 }}>
          Error: {error}
        </p>
        <button style={{ marginTop: 8 }} onClick={onRetry}>
          Retry
        </button>
      </div>
    );
  }

  return null;
};

// Status is a small helper to show loading and error states consistently
// across the app. It accepts a retry callback so pages can offer a retry action.
