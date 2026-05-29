"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { playSound } from "@/shared/lib/playSound";
import {
  BOARD_PADDING,
  H_SPACING,
  STEP_DURATION_MS,
  V_SPACING,
  FADE_OUT_MS,
} from "./constants";

const TRAIL_LENGTH = 18;

interface BallPosition {
  x: number;
  y: number;
}

export interface HitPeg {
  row: number;
  col: number;
}

interface Waypoint {
  x: number;
  y: number;
}

interface BallRenderState {
  pos: BallPosition;
  trail: BallPosition[];
  hitPeg: HitPeg | null;
  landedSlot: number | null;
  opacity: number;
}

interface BallAnimState {
  waypoints: Waypoint[];
  hitPegsForSegments: (HitPeg | null)[];
  totalDuration: number;
  finalSlot: number;
  startTime: number | null;
  currentSeg: number;
  trailHistory: BallPosition[];
  finished: boolean;
  finishTime: number | null;
}

function computeOffsets(rows: number): number[] {
  const offsets = [0];
  let offset = 0;
  for (let i = 0; i < rows; i++) {
    offset += Math.random() < 0.5 ? -1 : 1;
    offsets.push(offset);
  }
  return offsets;
}

function computeOffsetsFromPath(path: string): number[] {
  const offsets = [0];
  let offset = 0;
  for (const dir of path) {
    offset += dir === "L" ? -1 : 1;
    offsets.push(offset);
  }
  return offsets;
}

function cubicBezier(
  t: number,
  p0: number,
  p1: number,
  p2: number,
  p3: number,
): number {
  const u = 1 - t;
  return (
    u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3
  );
}

function getSegmentPosition(
  t: number,
  from: Waypoint,
  to: Waypoint,
  isInitialDrop: boolean,
): Waypoint {
  if (isInitialDrop) {
    return { x: from.x, y: from.y + (to.y - from.y) * (t * t) };
  }

  const dx = to.x - from.x;
  const dy = to.y - from.y;

  const cp1x = from.x + dx * 0.8;
  const cp1y = from.y + dy * 0.15;
  const cp2x = to.x;
  const cp2y = to.y - dy * 0.35;

  return {
    x: cubicBezier(t, from.x, cp1x, cp2x, to.x),
    y: cubicBezier(t, from.y, cp1y, cp2y, to.y),
  };
}

export function usePlinkoEngine(rows: number) {
  const [balls, setBalls] = useState<Map<number, BallRenderState>>(new Map());

  const ballsAnimRef = useRef<Map<number, BallAnimState>>(new Map());
  const rafRef = useRef<number | null>(null);
  const nextIdRef = useRef(0);

  const boardWidth = rows * H_SPACING + 2 * BOARD_PADDING;
  const centerX = boardWidth / 2;

  const masterLoop = useCallback((timestamp: number) => {
    const ballsAnim = ballsAnimRef.current;

    const renderUpdates = new Map<number, BallRenderState>();
    const toDelete: number[] = [];

    for (const [id, anim] of ballsAnim) {
      if (anim.finished) {
        if (anim.finishTime !== null) {
          const fadeElapsed = timestamp - anim.finishTime;
          if (fadeElapsed >= FADE_OUT_MS) {
            toDelete.push(id);
          } else {
            renderUpdates.set(id, {
              pos: anim.waypoints[anim.waypoints.length - 1],
              trail: [],
              hitPeg: null,
              landedSlot: anim.finalSlot,
              opacity: 1 - fadeElapsed / FADE_OUT_MS,
            });
          }
        }
        continue;
      }

      if (anim.startTime === null) {
        anim.startTime = timestamp;
      }

      const elapsed = Math.min(timestamp - anim.startTime, anim.totalDuration);
      const segProgress = elapsed / STEP_DURATION_MS;
      const totalSegments = anim.waypoints.length - 1;
      const segIndex = Math.min(Math.floor(segProgress), totalSegments - 1);
      const segT = segProgress - segIndex;

      const pos = getSegmentPosition(
        segT,
        anim.waypoints[segIndex],
        anim.waypoints[segIndex + 1],
        segIndex === 0,
      );

      anim.trailHistory = [pos, ...anim.trailHistory].slice(0, TRAIL_LENGTH);

      if (segIndex !== anim.currentSeg) {
        anim.currentSeg = segIndex;
        if (anim.hitPegsForSegments[segIndex] !== null) {
          playSound("touch");
        }
      }

      const currentHitPeg = anim.hitPegsForSegments[segIndex] ?? null;

      if (elapsed >= anim.totalDuration) {
        anim.finished = true;
        anim.finishTime = timestamp;

        renderUpdates.set(id, {
          pos: anim.waypoints[anim.waypoints.length - 1],
          trail: [],
          hitPeg: null,
          landedSlot: anim.finalSlot,
          opacity: 1,
        });
      } else {
        renderUpdates.set(id, {
          pos,
          trail: [...anim.trailHistory],
          hitPeg: currentHitPeg,
          landedSlot: null,
          opacity: 1,
        });
      }
    }

    for (const id of toDelete) {
      ballsAnim.delete(id);
    }

    if (renderUpdates.size > 0 || toDelete.length > 0) {
      setBalls((prev) => {
        const next = new Map(prev);
        for (const [id, state] of renderUpdates) {
          next.set(id, state);
        }
        for (const id of toDelete) {
          next.delete(id);
        }
        return next;
      });
    }

    if (ballsAnim.size > 0) {
      rafRef.current = requestAnimationFrame(masterLoop);
    } else {
      rafRef.current = null;
    }
  }, []);

  const drop = useCallback(
    (path?: string) => {
      const id = nextIdRef.current++;
      const offsets = path
        ? computeOffsetsFromPath(path)
        : computeOffsets(rows);

      const waypoints: Waypoint[] = [
        { x: centerX, y: BOARD_PADDING - V_SPACING },
        ...offsets.map((offset, i) => ({
          x: centerX + offset * (H_SPACING / 2),
          y: BOARD_PADDING + i * V_SPACING,
        })),
      ];

      const hitPegsForSegments: (HitPeg | null)[] = [null];
      for (let i = 1; i <= rows; i++) {
        hitPegsForSegments.push({ row: i - 1, col: (offsets[i] + i) / 2 });
      }

      const totalSegments = waypoints.length - 1;
      const totalDuration = totalSegments * STEP_DURATION_MS;
      const finalSlot = (offsets[rows] + rows) / 2;

      ballsAnimRef.current.set(id, {
        waypoints,
        hitPegsForSegments,
        totalDuration,
        finalSlot,
        startTime: null,
        currentSeg: -1,
        trailHistory: [],
        finished: false,
        finishTime: null,
      });

      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(masterLoop);
      }
    },
    [rows, centerX, masterLoop],
  );

  const allHitPegs = useMemo(() => {
    const set = new Set<string>();
    for (const ball of balls.values()) {
      if (ball.hitPeg) {
        set.add(`${ball.hitPeg.row}-${ball.hitPeg.col}`);
      }
    }
    return set;
  }, [balls]);

  const landedSlots = useMemo(() => {
    const slots = new Set<number>();
    for (const ball of balls.values()) {
      if (ball.landedSlot !== null) {
        slots.add(ball.landedSlot);
      }
    }
    return slots;
  }, [balls]);

  useEffect(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    ballsAnimRef.current.clear();
    setBalls(new Map());
    nextIdRef.current = 0;
  }, [rows]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  return { balls, drop, allHitPegs, landedSlots };
}
