export interface MandalaNode {
  x: number;
  y: number;
  cp1x: number;
  cp1y: number;
  cp2x: number;
  cp2y: number;
  endX: number;
  endY: number;
}

// The 33 intersection points of the "flower of life" pattern. Each maps a
// selected ball-flight tendency to the bezier control points used to draw
// the animated tracer line on the canvas.
export const MANDALA_NODES: MandalaNode[] = [
  { x: 0, y: 0, cp1x: 327, cp1y: -57, cp2x: 281, cp2y: 360, endX: 281, endY: 596 },
  { x: 0, y: 6, cp1x: 335, cp1y: -217, cp2x: 275, cp2y: -115, endX: 282, endY: 597 },
  { x: 4, y: 4, cp1x: 422, cp1y: 99, cp2x: 514, cp2y: -206, endX: 514, endY: 612 },
  { x: 6, y: 0, cp1x: 518, cp1y: 225, cp2x: 576, cp2y: 103, endX: 576, endY: 612 },
  { x: 4, y: -4, cp1x: 359, cp1y: 651, cp2x: 496, cp2y: 267, endX: 496, endY: 603 },
  { x: 0, y: -6, cp1x: 322, cp1y: 613, cp2x: 304, cp2y: 446, endX: 281, endY: 596 },
  { x: -4, y: -4, cp1x: 234, cp1y: 651, cp2x: 103, cp2y: 256, endX: 103, endY: 603 },
  { x: -6, y: 0, cp1x: 78, cp1y: 226, cp2x: 23, cp2y: 103, endX: 23, endY: 612 },
  { x: -4, y: 4, cp1x: 177, cp1y: 91, cp2x: 85, cp2y: -204, endX: 85, endY: 612 },
  { x: 1, y: 2, cp1x: 308, cp1y: 197, cp2x: 352, cp2y: -71, endX: 352, endY: 605 },
  { x: 2, y: 1, cp1x: 300, cp1y: 528, cp2x: 415, cp2y: -144, endX: 418, endY: 608 },
  { x: 2, y: -1, cp1x: 368, cp1y: 231, cp2x: 406, cp2y: 190, endX: 406, endY: 600 },
  { x: 1, y: -2, cp1x: 299, cp1y: 357, cp2x: 355, cp2y: 208, endX: 355, endY: 600 },
  { x: -1, y: -2, cp1x: 299, cp1y: 367, cp2x: 250, cp2y: 212, endX: 243, endY: 600 },
  { x: -2, y: -1, cp1x: 230, cp1y: 231, cp2x: 193, cp2y: 188, endX: 193, endY: 600 },
  { x: -2, y: 1, cp1x: 299, cp1y: 529, cp2x: 183, cp2y: -144, endX: 184, endY: 608 },
  { x: -1, y: 2, cp1x: 290, cp1y: 197, cp2x: 246, cp2y: -71, endX: 246, endY: 605 },
  { x: 0, y: 4, cp1x: 333, cp1y: -204, cp2x: 281, cp2y: 53, endX: 281, endY: 596 },
  { x: 3, y: 3, cp1x: 355, cp1y: 206, cp2x: 462, cp2y: -157, endX: 462, endY: 612 },
  { x: 4, y: 0, cp1x: 457, cp1y: 217, cp2x: 499, cp2y: 115, endX: 499, endY: 610 },
  { x: 3, y: -3, cp1x: 369, cp1y: 407, cp2x: 444, cp2y: 258, endX: 444, endY: 610 },
  { x: 0, y: -4, cp1x: 326, cp1y: 435, cp2x: 292, cp2y: 367, endX: 281, endY: 596 },
  { x: -3, y: -3, cp1x: 229, cp1y: 407, cp2x: 155, cp2y: 258, endX: 155, endY: 610 },
  { x: -4, y: 0, cp1x: 142, cp1y: 215, cp2x: 100, cp2y: 115, endX: 100, endY: 610 },
  { x: -3, y: 3, cp1x: 243, cp1y: 205, cp2x: 137, cp2y: -157, endX: 137, endY: 612 },
  { x: 2, y: 5, cp1x: 387, cp1y: -135, cp2x: 399, cp2y: -103, endX: 399, endY: 607 },
  { x: 5, y: 2, cp1x: 438, cp1y: 219, cp2x: 560, cp2y: -77, endX: 560, endY: 613 },
  { x: 5, y: -2, cp1x: 438, cp1y: 390, cp2x: 544, cp2y: 194, endX: 544, endY: 614 },
  { x: 2, y: -5, cp1x: 299, cp1y: 673, cp2x: 401, cp2y: 333, endX: 401, endY: 604 },
  { x: -2, y: -5, cp1x: 300, cp1y: 675, cp2x: 198, cp2y: 333, endX: 198, endY: 604 },
  { x: -5, y: -2, cp1x: 161, cp1y: 390, cp2x: 54, cp2y: 194, endX: 54, endY: 614 },
  { x: -5, y: 2, cp1x: 161, cp1y: 219, cp2x: 39, cp2y: -77, endX: 39, endY: 613 },
  { x: -2, y: 5, cp1x: 212, cp1y: -135, cp2x: 200, cp2y: -103, endX: 200, endY: 607 },
];

export type NodeTier = "primary" | "secondary" | "tertiary";

export interface FFNode {
  x: number;
  y: number;
  id: string;
  tier: NodeTier;
  dupes?: string[];
  recs?: string[];
}

// The same 33 intersection points, this time labelled with COBRA's real
// FutureFit hosel setting IDs (A1 = standard loft/lie).
export const FF_NODES: FFNode[] = [
  { x: 0, y: 0, id: "a1", tier: "primary", dupes: ["b2", "c3", "d4", "h8", "g7", "f6", "e5"] },
  { x: 0, y: 6, id: "c7", tier: "secondary", recs: ["d6", "c8", "b7"] },
  { x: 4, y: 4, id: "b6", tier: "secondary", recs: ["a7", "b7", "a6"] },
  { x: 6, y: 0, id: "a5", tier: "secondary", recs: ["b4", "a6", "a4"] },
  { x: 4, y: -4, id: "h4", tier: "secondary", recs: ["g4", "a3", "a4"] },
  { x: 0, y: -6, id: "g3", tier: "secondary", recs: ["f3", "f4", "g4"] },
  { x: -4, y: -4, id: "f2", tier: "secondary", recs: ["f1", "g1", "f3"] },
  { x: -6, y: 0, id: "e1", tier: "secondary", recs: ["d1", "d2", "f1"] },
  { x: -4, y: 4, id: "d8", tier: "secondary", recs: ["d1", "c1", "c8"] },
  { x: 1, y: 2, id: "a8", tier: "tertiary", dupes: ["d5"], recs: ["d6", "a7"] },
  { x: 2, y: 1, id: "c4", tier: "tertiary", dupes: ["h7"], recs: ["a7", "b4"] },
  { x: 2, y: -1, id: "b3", tier: "tertiary", dupes: ["g6"], recs: ["b4", "a3"] },
  { x: 1, y: -2, id: "a2", tier: "tertiary", dupes: ["f5"], recs: ["f4", "a3"] },
  { x: -1, y: -2, id: "h1", tier: "tertiary", dupes: ["e4"], recs: ["g1", "f4"] },
  { x: -2, y: -1, id: "d3", tier: "tertiary", dupes: ["g8"], recs: ["d2", "g1"] },
  { x: -2, y: 1, id: "c2", tier: "tertiary", dupes: ["f7"], recs: ["d2", "c1"] },
  { x: -1, y: 2, id: "b1", tier: "tertiary", dupes: ["e6"], recs: ["c1", "d6"] },
  { x: 0, y: 4, id: "d6", tier: "tertiary", dupes: ["b8"], recs: ["c7", "c8", "b7"] },
  { x: 3, y: 3, id: "a7", tier: "tertiary", dupes: ["c5"], recs: ["b6", "b7", "a6"] },
  { x: 4, y: 0, id: "b4", tier: "tertiary", dupes: ["h6"], recs: ["a5", "a6", "a4"] },
  { x: 3, y: -3, id: "a3", tier: "tertiary", dupes: ["g5"], recs: ["h4", "g4", "a4"] },
  { x: 0, y: -4, id: "f4", tier: "tertiary", dupes: ["h2"], recs: ["g3", "f3", "g4"] },
  { x: -3, y: -3, id: "g1", tier: "tertiary", dupes: ["e3"], recs: ["f2", "f1", "f3"] },
  { x: -4, y: 0, id: "d2", tier: "tertiary", dupes: ["f8"], recs: ["e1", "d1", "f1"] },
  { x: -3, y: 3, id: "c1", tier: "tertiary", dupes: ["e7"], recs: ["d8", "d1", "c8"] },
  { x: 2, y: 5, id: "b7", tier: "tertiary", dupes: ["c6"], recs: ["c7", "b6"] },
  { x: 5, y: 2, id: "a6", tier: "tertiary", dupes: ["b5"], recs: ["b6", "a5"] },
  { x: 5, y: -2, id: "a4", tier: "tertiary", dupes: ["h5"], recs: ["a5", "h4"] },
  { x: 2, y: -5, id: "g4", tier: "tertiary", dupes: ["h3"], recs: ["g3", "h4"] },
  { x: -2, y: -5, id: "f3", tier: "tertiary", dupes: ["g2"], recs: ["f2", "g3"] },
  { x: -5, y: -2, id: "f1", tier: "tertiary", dupes: ["e2"], recs: ["e1", "f2"] },
  { x: -5, y: 2, id: "d1", tier: "tertiary", dupes: ["d8"], recs: ["e1", "d8"] },
  { x: -2, y: 5, id: "c8", tier: "tertiary", dupes: ["d7"], recs: ["d8", "c7"] },
];

// Loft (rows, top→bottom = +2..-2) and lie (columns, left→right, mirrored
// for left-handed) scale, indexed 0-14 across the 15x15 grid.
export const FF_SCALE = [
  "",
  "+2",
  "+1.7",
  "+1.4",
  "+1",
  "+0.7",
  "+0.3",
  "STD",
  "-0.3",
  "-0.7",
  "-1",
  "-1.4",
  "-1.7",
  "-2",
  "",
];

export const GRID_COORDS: number[] = [-7, -6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];
