import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

const tones = {
  sky: "bg-sky-50 text-brand",
  white: "bg-white text-brand",
  indigo: "bg-indigo-50 text-indigo-600",
  glass: "bg-sky-400/14 text-sky-400",
  frost: "bg-white/16 text-white",
  gradient: "bg-icon-brand text-white shadow-icon-glow",
} as const;

const sizes = {
  sm: "size-8 rounded-9",
  md: "size-10 rounded-10",
  lg: "size-10.5 rounded-12",
  xl: "size-11 rounded-13",
  /** Supply size and radius through className. */
  custom: "",
} as const;

type IconTileProps = {
  icon: LucideIcon;
  tone?: keyof typeof tones;
  size?: keyof typeof sizes;
  iconSize?: number;
  strokeWidth?: number;
  className?: string;
};

/** Rounded square holding a line icon. Decorative: hidden from assistive tech. */
export function IconTile({ icon: Icon, tone = "sky", size = "md", iconSize = 20, strokeWidth = 1.6, className }: IconTileProps) {
  return (
    <span aria-hidden="true" className={cn("inline-flex flex-none items-center justify-center", tones[tone], sizes[size], className)}>
      <Icon size={iconSize} strokeWidth={strokeWidth} />
    </span>
  );
}
