import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SmartLink } from "./SmartLink";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/** "Learn more →" style text link with a 44px tap target. */
export function ArrowLink({ href, children, className }: ArrowLinkProps) {
  return (
    <SmartLink
      href={href}
      className={cn(
        "group/arrow inline-flex min-h-11 items-center gap-1.5 self-start font-semibold no-underline hover:underline hover:underline-offset-4",
        className,
      )}
    >
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 transition-transform duration-200 group-hover/arrow:translate-x-0.5"
        strokeWidth={1.75}
      />
    </SmartLink>
  );
}
