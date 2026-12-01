import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

const sizes = {
  site: "max-w-site", // 1240px content width
  wide: "max-w-wide", // 1280px hero/header width
  article: "max-w-225", // 900px article header
} as const;

type ContainerProps = {
  children: ReactNode;
  size?: keyof typeof sizes;
  className?: string;
};

export function Container({ children, size = "site", className }: ContainerProps) {
  return <div className={cn("mx-auto box-border w-full px-gutter", sizes[size], className)}>{children}</div>;
}
