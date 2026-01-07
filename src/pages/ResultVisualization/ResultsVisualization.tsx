import "./ResultsVisualization.css";
import { useMemo } from "react";

import { useResultVisualization } from "../../hooks/useGridPlayback";
import { createColorScale } from "../../utils/createColorScale";

import { Status } from "../../components/Status";
import { MetricTabs } from "../../components/MetricTabs";
import { Grid } from "../../components/Grid";
import { Controls } from "../../components/Controls";

export default function ResultsVisualization() {
  const { state, actions, view } = useResultVisualization();

  // Compute color scale once per grid update (performance)
  const colorScale = useMemo(
    () => createColorScale(view.numericGrid),
    [view.numericGrid]
  );

  return (
    <div className="container">
      <MetricTabs
        active={state.metric}
        onChange={actions.setMetric}
        labels={view.metricLabels}
      />

      <Status
        loading={state.loading}
        error={state.error}
        onRetry={actions.reload}
      />

      {!state.loading && !state.error && (
        <>
          <Grid
            grid={state.grid}
            gridSize={state.gridSize}
            colorScale={colorScale}
            getCellLabel={view.getCellLabel}
          />

          <Controls
            isPlaying={state.isPlaying}
            step={state.step}
            onPlay={actions.play}
            onPause={actions.pause}
            onReset={actions.reset}
            onNext={actions.next}
            onPrev={actions.prev}
            speedMs={state.speedMs}
            onSpeedChange={actions.setSpeed}
            gridSize={state.gridSize}
            onGridSizeChange={actions.setGridSize}
          />
        </>
      )}
    </div>
  );
}
