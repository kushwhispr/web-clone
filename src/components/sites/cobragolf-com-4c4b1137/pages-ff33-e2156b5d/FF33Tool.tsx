"use client";

import { useCallback, useRef, useState } from "react";
import "./ff33.css";
import { LandingStage } from "./LandingStage";
import { MandalaStage } from "./MandalaStage";
import { FFGridStage } from "./FFGridStage";
import { FF_NODES, MANDALA_NODES } from "./ff33-data";

type Stage = "landing" | "mandala" | "ff";

const START_X = 300;
const START_Y = 900;
const CANVAS_W = 600;
const CANVAS_H = 900;

function bezierPoint(
  t: number,
  p0x: number,
  p0y: number,
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number,
  p3x: number,
  p3y: number,
) {
  const mt = 1 - t;
  return {
    x: mt * mt * mt * p0x + 3 * mt * mt * t * p1x + 3 * mt * t * t * p2x + t * t * t * p3x,
    y: mt * mt * mt * p0y + 3 * mt * mt * t * p1y + 3 * mt * t * t * p2y + t * t * t * p3y,
  };
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

export function FF33Tool({ fitterMode = false }: { fitterMode?: boolean }) {
  const [stage, setStage] = useState<Stage>(fitterMode ? "ff" : "landing");
  const [hand, setHand] = useState<"right" | "left">("right");
  const [selectedMandala, setSelectedMandala] = useState<{ x: number; y: number } | null>(null);
  const [curveActive, setCurveActive] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animFrameId = useRef<number | null>(null);

  const drawCurve = useCallback(
    (cp1x: number, cp1y: number, cp2x: number, cp2y: number, endX: number, endY: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!ctx) return;
      if (animFrameId.current) cancelAnimationFrame(animFrameId.current);
      const totalFrames = 55;
      let frame = 0;
      const animate = () => {
        frame++;
        const rawT = Math.min(frame / totalFrames, 1);
        const t = easeOutCubic(rawT);
        ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);
        ctx.beginPath();
        ctx.moveTo(START_X, START_Y);
        const steps = 60;
        for (let i = 1; i <= steps; i++) {
          const st = (i / steps) * t;
          const pt = bezierPoint(st, START_X, START_Y, cp1x, cp1y, cp2x, cp2y, endX, endY);
          ctx.lineTo(pt.x, pt.y);
        }
        ctx.lineWidth = 3;
        ctx.strokeStyle = "rgba(76,187,23,1)";
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
        if (rawT < 1) {
          animFrameId.current = requestAnimationFrame(animate);
        } else {
          animFrameId.current = null;
        }
      };
      animate();
    },
    [],
  );

  const handleSelectMandala = useCallback(
    (x: number, y: number) => {
      const node = MANDALA_NODES.find((n) => n.x === x && n.y === y);
      if (!node) return;
      drawCurve(node.cp1x, node.cp1y, node.cp2x, node.cp2y, node.endX, node.endY);
      setSelectedMandala({ x, y });
      setCurveActive(true);
    },
    [drawCurve],
  );

  const handleSubmit = useCallback(() => {
    if (!selectedMandala) return;
    const recX = selectedMandala.x !== 0 ? selectedMandala.x * -1 : 0;
    const recY = selectedMandala.y !== 0 ? selectedMandala.y * -1 : 0;
    const recNode = FF_NODES.find((n) => n.x === recX && n.y === recY);
    window.scrollTo(0, 0);
    setStage("ff");
    setTimeout(() => {
      if (recNode) setActiveId(recNode.id);
    }, 300);
  }, [selectedMandala]);

  const handleReset = useCallback(() => {
    window.location.reload();
  }, []);

  const handleClear = useCallback(() => {
    setActiveId(null);
  }, []);

  const handleToggleHand = useCallback((next: "right" | "left") => {
    setHand(next);
  }, []);

  return (
    <>
      {stage === "landing" && (
        <LandingStage
          hand={hand}
          onToggleHand={() => setHand((h) => (h === "right" ? "left" : "right"))}
          onNext={() => setStage("mandala")}
        />
      )}
      {stage === "mandala" && (
        <MandalaStage
          canvasRef={canvasRef}
          selected={selectedMandala}
          curveActive={curveActive}
          showSubmit={curveActive}
          onSubmit={handleSubmit}
          onSelect={handleSelectMandala}
        />
      )}
      {stage === "ff" && (
        <FFGridStage
          hand={hand}
          activeId={activeId}
          onSelectNode={setActiveId}
          onReset={handleReset}
          onClear={handleClear}
          onToggleHand={handleToggleHand}
          fitterMode={fitterMode}
        />
      )}
    </>
  );
}
