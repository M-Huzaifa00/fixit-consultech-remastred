import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";

type InnerSectionProps = {
  children: ReactNode;
  /** Alternate band: slate-50 background with hairlines top and bottom. */
  alt?: boolean;
  /** "lg" = 64–120px vertical padding, "md" = 64–112px. */
  spacing?: "lg" | "md";
  id?: string;
  labelledBy?: string;
  className?: string;
  containerClassName?: string;
};

export function InnerSection({ children, alt, spacing = "lg", id, labelledBy, className, containerClassName }: InnerSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("defer-render", alt && "border-y border-slate-200 bg-slate-50", className)}
    >
      <Container className={cn(spacing === "lg" ? "py-section" : "py-section-sm", containerClassName)}>{children}</Container>
    </section>
  );
}

const headingSizes = {
  h2: "text-h2 leading-110",
  sm: "text-h2-sm leading-110",
  local: "text-h2-local leading-110",
} as const;

type InnerIntroProps = {
  eyebrow: string;
  title: ReactNode;
  id: string;
  size?: keyof typeof headingSizes;
  className?: string;
  children?: ReactNode;
};

/** Eyebrow + H2 used at the top of inner-page sections. */
export function InnerIntro({ eyebrow, title, id, size = "h2", className = "mb-11 max-w-170", children }: InnerIntroProps) {
  return (
    <div className={className}>
      <Eyebrow tone="indigo" className="mb-3.5">
        {eyebrow}
      </Eyebrow>
      <h2 id={id} className={cn("m-0 font-display font-semibold tracking-snug text-ink text-balance", headingSizes[size])}>
        {title}
      </h2>
      {children}
    </div>
  );
}

/** Standard white card on inner pages. */
export const innerCard = "box-border rounded-18 border border-slate-200 bg-white p-6";
export const innerH3 = "m-0 font-display text-21 font-semibold leading-125 text-ink";
export const innerBody = "m-0 text-16 leading-160 text-slate-600";
export const innerLead = "m-0 text-lead leading-160 text-slate-600";
