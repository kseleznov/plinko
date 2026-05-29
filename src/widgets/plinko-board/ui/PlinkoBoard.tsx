"use client";

import { useEffect, useRef, useState } from "react";
import {
  BALL_SIZE,
  BOARD_PADDING,
  H_SPACING,
  PEG_SIZE,
  V_SPACING,
} from "../model/constants";
import { usePlinkoEngine } from "../model/usePlinkoEngine";
import { MultiplierSlots } from "./MultiplierSlots";
import { useBetStore, usePendingDropStore } from "@/features/place-bet";

const SLOT_HEIGHT = H_SPACING;
const GAP = 12; // gap-3

export function PlinkoBoard() {
  const { rows, risk } = useBetStore();
  const { pendingPath, setPendingPath } = usePendingDropStore();
  const { balls, drop, allHitPegs, landedSlots } = usePlinkoEngine(rows);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (pendingPath) {
      drop(pendingPath);
      setPendingPath(null);
    }
  }, [pendingPath, drop, setPendingPath]);

  const boardWidth = rows * H_SPACING + 2 * BOARD_PADDING;
  const boardHeight = rows * V_SPACING + 2 * BOARD_PADDING;
  const naturalTotalHeight = boardHeight + GAP + SLOT_HEIGHT;
  const centerX = boardWidth / 2;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      setScale(Math.min(width / boardWidth, height / naturalTotalHeight, 1));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [boardWidth, naturalTotalHeight]);

  const pegs = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: r + 2 }, (_, p) => ({
      key: `${r}-${p}`,
      row: r,
      col: p,
      x: centerX + (p - (r + 1) / 2) * H_SPACING,
      y: BOARD_PADDING + r * V_SPACING,
    })),
  ).flat();

  return (
    <div
      ref={containerRef}
      className="w-full flex-1 overflow-hidden flex items-start justify-center pt-3 px-3"
    >
      <div
        className="flex flex-col items-center gap-3 shrink-0"
        style={{
          transform: `scale(${scale})`,
          transformOrigin: "top center",
        }}
      >
        <div
          className="relative select-none"
          style={{ width: boardWidth, height: boardHeight }}
        >
          {pegs.map(({ key, row, col, x, y }) => {
            const isHit = allHitPegs.has(`${row}-${col}`);
            return (
              <div
                key={key}
                className="absolute rounded-full"
                style={{
                  width: PEG_SIZE,
                  height: PEG_SIZE,
                  left: x - PEG_SIZE / 2,
                  top: y - PEG_SIZE / 2,
                  background: isHit
                    ? "#ffffff"
                    : "radial-gradient(circle at 35% 35%, #5c6478, #353a4a)",
                  boxShadow: isHit
                    ? "0 0 6px 2px rgba(255, 255, 255, 0.9)"
                    : "none",
                  transition:
                    "background 120ms ease-out, box-shadow 120ms ease-out",
                }}
              />
            );
          })}

          {[...balls.entries()].map(([id, ball]) => (
            <div
              key={id}
              className="absolute rounded-full pointer-events-none z-10"
              style={{
                width: BALL_SIZE,
                height: BALL_SIZE,
                left: ball.pos.x - BALL_SIZE / 2,
                top: ball.pos.y - BALL_SIZE / 2,
                background:
                  "radial-gradient(circle at 35% 35%, #ffffff, #c0c0c0)",
                boxShadow: "0 2px 8px rgba(255, 255, 255, 0.3)",
                opacity: ball.opacity,
              }}
            />
          ))}
        </div>

        <MultiplierSlots rows={rows} risk={risk} landedSlots={landedSlots} />
      </div>
    </div>
  );
}
