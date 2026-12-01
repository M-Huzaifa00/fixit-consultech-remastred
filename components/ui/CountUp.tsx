"use client";

import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useRef } from "react";

type CountFormat = "integer" | "thousands" | "k1" | "m2";

type CountUpProps = {
  to: number;
  from?: number;
  format?: CountFormat;
  prefix?: string;
  suffix?: string;
  duration?: number;
  delay?: number;
  /** Start when 35% visible (default) or straight after mount. */
  trigger?: "view" | "mount";
  className?: string;
};

function formatValue(value: number, format: CountFormat): string {
  switch (format) {
    case "thousands":
      return Math.round(value).toLocaleString("en-US");
    case "k1":
      return `${value.toFixed(1)}K`;
    case "m2":
      return `${value.toFixed(2)}M`;
    default:
      return String(Math.round(value));
  }
}

const easeOutCubic = [0.33, 1, 0.68, 1] as const;

/**
 * Animated number. The final value is server-rendered (so it is correct
 * without JavaScript and for reduced-motion users), then counts up from
 * `from` once triggered.
 */
export function CountUp({
  to,
  from = 0,
  format = "integer",
  prefix = "",
  suffix = "",
  duration = 1.4,
  delay = 0,
  trigger = "view",
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduceMotion = useReducedMotion();
  const value = useMotionValue(to);
  const text = useTransform(value, (v) => `${prefix}${formatValue(v, format)}${suffix}`);
  const inView = useInView(ref, { once: true, amount: 0.35 });

  useEffect(() => {
    if (reduceMotion) return;
    value.set(from);
  }, [reduceMotion, from, value]);

  useEffect(() => {
    if (reduceMotion) return;
    if (trigger === "view" && !inView) return;
    const controls = animate(value, to, { duration, delay, ease: easeOutCubic });
    return () => controls.stop();
  }, [inView, trigger, reduceMotion, to, duration, delay, value]);

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}
