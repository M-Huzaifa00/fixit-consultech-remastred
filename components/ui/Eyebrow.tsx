import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

const tones = {
  brand: "text-brand",
  brandDark: "text-brand-700",
  sky: "text-sky-400",
  indigo: "text-indigo-700",
  indigoLight: "text-indigo-300",
} as const;

type EyebrowProps = {
  children: ReactNode;
  tone?: keyof typeof tones;
  as?: ElementType;
  className?: string;
};

/** Small uppercase label that sits above section headings. */
export function Eyebrow({ children, tone = "brand", as: Tag = "p", className }: EyebrowProps) {
  return (
    <Tag className={cn("m-0 text-12 font-semibold uppercase tracking-eyebrow", tones[tone], className)}>{children}</Tag>
  );
}
