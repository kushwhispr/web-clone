import { CSSProperties } from "react";
import Image from "next/image";
import { FF_NODES, FF_SCALE, GRID_COORDS, type FFNode } from "./ff33-data";

const ASSETS = "/sites/cobragolf-com-4c4b1137/pages-ff33-e2156b5d/images";

function loftFor(y: number) {
  return FF_SCALE[7 - y];
}

function lieFor(x: number, hand: "right" | "left") {
  const idx = x + 7;
  return hand === "left" ? [...FF_SCALE].reverse()[idx] : FF_SCALE[idx];
}

function describeLoft(loft: string) {
  if (!loft) return "--";
  if (loft.includes("+")) return `${loft}° higher`;
  if (loft.includes("-")) return `${loft}° lower`;
  return loft;
}

function describeLie(lie: string) {
  if (!lie) return "--";
  if (lie.includes("+")) return `${lie}° upright`;
  if (lie.includes("-")) return `${lie}° flat`;
  return lie;
}

function nodeStyle(node: FFNode, activeNode: FFNode | undefined): CSSProperties {
  if (!activeNode) return {};
  const isActive = node.id === activeNode.id;
  const isRec = activeNode.recs?.includes(node.id);
  if (isActive || isRec) {
    return node.tier === "primary"
      ? { color: "white", borderImageSource: `url(${ASSETS}/primary_node_border_green.png)` }
      : { color: "white", borderColor: "white" };
  }
  return node.tier === "primary"
    ? { color: "#727272", borderColor: "#727272", borderImageSource: `url(${ASSETS}/primary_node_border_gray.png)` }
    : { color: "#727272", borderColor: "#727272" };
}

export function FFGridStage({
  hand,
  activeId,
  onSelectNode,
  onReset,
  onClear,
  onToggleHand,
  fitterMode,
}: {
  hand: "right" | "left";
  activeId: string | null;
  onSelectNode: (id: string) => void;
  onReset: () => void;
  onClear: () => void;
  onToggleHand: (hand: "right" | "left") => void;
  fitterMode: boolean;
}) {
  const activeNode = FF_NODES.find((n) => n.id === activeId);
  const tl = hand === "left" ? "FLAT" : "UPRIGHT";
  const tr = hand === "left" ? "UPRIGHT" : "FLAT";

  return (
    <div className="ff">
      <div className="ff-cols">
        <div className="ff-col1" />
        <div className="ff-col2">
          <div className="ff-header">
            <div className="logo-col">
              <Image
                src={`${ASSETS}/ff_logo_black.svg`}
                alt="FutureFit"
                width={90}
                height={12}
              />
            </div>
            <div className="hand-col">
              <Image
                src={`${ASSETS}/ff_logo_${hand}_black.svg`}
                alt=""
                width={90}
                height={12}
              />
            </div>
          </div>
          <div className="ff-contain">
            <div className="grid-labels grid-labels-top">
              <span className="grid-label-top-left">{tl}</span>
              <span className="grid-label-top-center">HIGHEST</span>
              <span className="grid-label-top-right">{tr}</span>
            </div>
            <div className="grid-labels grid-labels-right">
              <span className="vert-text">RIGHT</span>
            </div>
            <div className="grid-labels grid-labels-bottom">
              <span className="grid-label-bottom-left">{tl}</span>
              <span className="grid-label-bottom-center">LOWEST</span>
              <span className="grid-label-bottom-right">{tr}</span>
            </div>
            <div className="grid-labels grid-labels-left">
              <span className="vert-text">LEFT</span>
            </div>
            <div className="grid-contain">
              <div className="grid-container" id="ff-grid">
                {GRID_COORDS.slice()
                  .reverse()
                  .flatMap((row) =>
                    GRID_COORDS.map((col) => {
                      const node = FF_NODES.find(
                        (n) => n.x === col && n.y === row,
                      );
                      const loft = loftFor(row);
                      const lie = lieFor(col, hand);
                      return (
                        <div
                          key={`${col},${row}`}
                          className="grid-item"
                          data-x={col}
                          data-y={row}
                          data-loft={loft}
                          data-lie={lie}
                          id={node?.id}
                        >
                          {node && (
                            <div
                              className={`grid-item-content ${node.tier}-node ${node.id === activeId ? "active-node" : ""}`}
                              style={nodeStyle(node, activeNode)}
                              onClick={() => onSelectNode(node.id)}
                            >
                              {node.id.toUpperCase()}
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

        <div className="ff-col3">
          <div style={{ width: "100%" }}>
            <div className="nodepop-container">
              <div className="nodepop-recommendation">
                <h3 className="h3 m-0">Your Recommended Setting</h3>
                <span id="setting-text">
                  {activeNode ? activeNode.id.toUpperCase() : "--"}
                </span>
              </div>
              <div className="nodepop-details-container">
                <div className="nodepop-details">
                  <div className="np-left">LOFT:</div>
                  <div className="np-right">
                    <span id="loft-text">
                      {activeNode ? describeLoft(loftFor(activeNode.y)) : "--"}
                    </span>
                  </div>
                </div>
                <div className="nodepop-details">
                  <div className="np-left">LIE:</div>
                  <div className="np-right">
                    <span id="lie-text">
                      {activeNode
                        ? describeLie(lieFor(activeNode.x, hand))
                        : "--"}
                    </span>
                  </div>
                </div>
                <div className="nodepop-details">
                  <div className="np-left">Also try:</div>
                  <div className="np-right">
                    <span id="rec-text">
                      {activeNode?.recs
                        ? activeNode.recs.join(",").toUpperCase()
                        : "--"}
                    </span>
                  </div>
                </div>
              </div>
              <p className="nodepop-footer">
                Click on surrounding settings to view additional loft and lie
                settings.
              </p>
            </div>

            <div className="ff-actions text-center w100 pt-5">
              {!fitterMode && (
                <p className="button button--primary color-inverse" onClick={onReset}>
                  RESET
                </p>
              )}
              <span
                className="fitter-hand-toggles"
                style={{ display: fitterMode ? "unset" : "none" }}
              >
                <p
                  onClick={() => onToggleHand("right")}
                  className="button button--primary color-inverse"
                >
                  RIGHT HANDED
                </p>
                <p
                  onClick={() => onToggleHand("left")}
                  className="button button--primary color-inverse"
                  style={{ marginLeft: 15 }}
                >
                  LEFT HANDED
                </p>
              </span>
              <p
                className="button button--primary color-inverse text-black"
                style={{ marginLeft: 15 }}
                onClick={onClear}
              >
                CLEAR
              </p>
            </div>

            {fitterMode && (
              <div className="rhd_lhh_link pt-3 pb-5">
                <a
                  href="https://cdn.shopify.com/s/files/1/0634/7833/3657/files/ff_rhs_lhh.jpg"
                  target="_blank"
                  rel="noreferrer"
                >
                  RH DIAL/LH HEAD CHART
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
