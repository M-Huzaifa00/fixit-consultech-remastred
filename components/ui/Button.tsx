import { ArrowRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SmartLink } from "./SmartLink";

const variants = {
  /** FixIT blue — primary action on the homepage and shared components. */
  brand: "bg-brand text-white hover:bg-brand-700",
  navy: "bg-navy text-white hover:bg-navy-700",
  white: "bg-white text-brand-700 hover:bg-sky-50",
  outlineBrand: "border-[1.5px] border-brand bg-white text-brand-700 hover:bg-sky-50",
  glass: "border border-white/20 bg-white/6 text-white hover:bg-white/10",
  outlineLight: "border border-white/24 text-white hover:bg-white/8",
  /** Inner-page template palette. */
  indigo: "bg-indigo-600 text-white hover:bg-indigo-700",
  secondary: "border border-slate-300 bg-white text-ink hover:border-slate-400",
  ink: "bg-ink text-white hover:bg-slate-800",
  inkLight: "bg-white text-ink hover:bg-indigo-50",
} as const;

const sizes = {
  sm: "min-h-11 px-4 text-14 rounded-10",
  md: "min-h-12 px-5 text-15 rounded-12",
  lg: "min-h-13 px-6 text-16 rounded-12",
  xl: "min-h-14 px-7 text-17 rounded-12",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

const base =
  "inline-flex items-center justify-center gap-2 font-semibold no-underline transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60";

function classesFor({ variant = "brand", size = "lg", className }: Omit<CommonProps, "children" | "arrow">) {
  return cn(base, variants[variant], sizes[size], className);
}

export function ButtonLink({
  href,
  variant,
  size,
  arrow,
  className,
  children,
  ...rest
}: CommonProps & { href: string; "aria-label"?: string }) {
  return (
    <SmartLink href={href} className={classesFor({ variant, size, className })} {...rest}>
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="size-4.5" strokeWidth={1.75} />}
    </SmartLink>
  );
}

export function Button({
  variant,
  size,
  arrow,
  className,
  children,
  type = "button",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button type={type} className={classesFor({ variant, size, className })} {...rest}>
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="size-4.5" strokeWidth={1.75} />}
    </button>
  );
}
