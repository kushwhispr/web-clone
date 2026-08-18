import { RefObject } from "react";
import { GRID_COORDS, MANDALA_NODES } from "./ff33-data";

export function MandalaStage({
  canvasRef,
  selected,
  curveActive,
  onSelect,
  showSubmit,
  onSubmit,
}: {
  canvasRef: RefObject<HTMLCanvasElement | null>;
  selected: { x: number; y: number } | null;
  curveActive: boolean;
  onSelect: (x: number, y: number) => void;
  showSubmit: boolean;
  onSubmit: () => void;
}) {
  return (
    <div className="mandala">
      <div className="mandala-copy--heading">
        <p className="max-width-900">
          Select your typical ball flight on the chart below.
        </p>
      </div>
      <div className="mbg">
        <div className="mandala-contain overlay_parent">
          <div className="overlay_child1">
            <canvas ref={canvasRef} id="myCanvas" width={600} height={900} />
          </div>
          <div className="overlay_child2">
            <div className="mandala-grid-contain">
              <div
                className={`mandala-grid-container ${curveActive ? "curve-active" : ""}`}
              >
                {GRID_COORDS.slice()
                  .reverse()
                  .flatMap((row) =>
                    GRID_COORDS.map((col) => {
                      const node = MANDALA_NODES.find(
                        (n) => n.x === col && n.y === row,
                      );
                      const isActive =
                        selected?.x === col && selected?.y === row;
                      return (
                        <div
                          key={`${col},${row}`}
                          className="grid-item"
                          data-x={col}
                          data-y={row}
                        >
                          {node && (
                            <div
                              className={`grid-item-content mandala-node ${isActive ? "ff-active" : ""}`}
                              onClick={() => onSelect(col, row)}
                            >
                              &nbsp;
                            </div>
                          )}
                        </div>
                      );
                    }),
                  )}
              </div>
            </div>
          </div>
        </div>
        <div
          className="submit_container"
          style={{ display: showSubmit ? "flex" : "none" }}
        >
          <div className="button" onClick={onSubmit}>
            Click for Recommended Settings
          </div>
        </div>
      </div>
    </div>
  );
}
