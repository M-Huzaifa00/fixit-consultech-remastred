"use client";

import { motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect } from "react";

type CloseCounterProps = {
  total: number;
  /** When the first task ticks (ms); later ones follow every `step` ms. Matches the CSS tick delays. */
  start: number;
  step: number;
};

/** "n/4" counter that advances in sync with the checklist's CSS tick animation. */
export function CloseCounter({ total, start, step }: CloseCounterProps) {
  const reduceMotion = useReducedMotion();
  const done = useMotionValue(total);
  const label = useTransform(done, (n) => `${n}/${total}`);

  useEffect(() => {
    if (reduceMotion) return;
    done.set(0);
    const timers = Array.from({ length: total }, (_, i) => window.setTimeout(() => done.set(i + 1), start + i * step));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [reduceMotion, done, total, start, step]);

  return <motion.span className="tabular-nums text-gray-500">{label}</motion.span>;
}
