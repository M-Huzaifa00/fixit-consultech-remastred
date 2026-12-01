import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Homepage (FixIT palette) and inner-page (slate/indigo palette) status tones. */
const tones = {
  pos: "bg-pos-50 text-pos-700",
  info: "bg-sky-50 text-brand-700",
  warn: "bg-warn-50 text-warn-700",
  ok: "bg-emerald-50 text-emerald-700",
  indigo: "bg-indigo-50 text-indigo-800",
  amber: "bg-amber-50 text-amber-700",
} as const;

const dots = {
  pos: "bg-pos",
  info: "bg-brand",
  warn: "bg-warn",
  ok: "bg-emerald-500",
  indigo: "bg-indigo-600",
  amber: "bg-star",
} as const;

const sizes = {
  sm: "px-2.25 py-0.75",
  md: "px-2.5 py-1",
} as const;

export type ChipTone = keyof typeof tones;

type ChipProps = {
  tone: ChipTone;
  children: ReactNode;
  dot?: boolean;
  size?: keyof typeof sizes;
  className?: string;
};

export function Chip({ tone, children, dot, size = "md", className }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full text-12 font-semibold tabular-nums",
        tones[tone],
        sizes[size],
        className,
      )}
    >
      {dot && <span aria-hidden="true" className={cn("size-1.5 rounded-full", dots[tone])} />}
      {children}
    </span>
  );
}
