"use client";

import { useMemo } from "react";
import styles from "./FirePeg.module.css";

const PARTS = 10;

// font-size: 4px → container: 8em×12em = 32px×48px
// ball: 3em = 12px at bottom: 0.5em → ball center = y, left = x - 16, top = y - 40
const CONTAINER_W = 32;
const CONTAINER_H = 48;
const BALL_CENTER_FROM_BOTTOM = 8; // 0.5em + 1.5em = 2em = 8px

interface FirePegProps {
  x: number;
  y: number;
}

export function FirePeg({ x, y }: FirePegProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: PARTS }, (_, i) => ({
        delay: Math.random(),
        left: `calc((100% - 3em) * ${i / PARTS})`,
      })),
    [],
  );

  return (
    <div
      className={styles.fire}
      style={{
        left: x - CONTAINER_W / 2,
        top: y - (CONTAINER_H - BALL_CENTER_FROM_BOTTOM),
      }}
    >
      <div className={styles.ball} />
      {particles.map((p, i) => (
        <div
          key={i}
          className={styles.particle}
          style={{ animationDelay: `${p.delay}s`, left: p.left }}
        />
      ))}
    </div>
  );
}
