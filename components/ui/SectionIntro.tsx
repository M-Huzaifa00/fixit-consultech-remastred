import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

type SectionIntroProps = {
  eyebrow: string;
  title: ReactNode;
  eyebrowTone?: "brand" | "brandDark" | "sky";
  /** Heading colour; defaults to navy for light sections. */
  titleClassName?: string;
  /** Content shown to the right on wide screens (paragraph, link, badges). */
  aside?: ReactNode;
  headingClassName?: string;
  className?: string;
  id?: string;
};

/** Homepage section header: eyebrow + H2 on the left, optional aside on the right. */
export function SectionIntro({
  eyebrow,
  title,
  eyebrowTone = "brand",
  titleClassName = "text-navy",
  aside,
  headingClassName = "max-w-160",
  className,
  id,
}: SectionIntroProps) {
  return (
    <div className={cn("flex flex-wrap items-end justify-between gap-x-12 gap-y-5", className)}>
      <div className={cn("flex flex-col gap-4", headingClassName)}>
        <Eyebrow as="div" tone={eyebrowTone}>
          {eyebrow}
        </Eyebrow>
        <h2
          id={id}
          className={cn(
            "m-0 font-display text-section font-semibold leading-106 tracking-tight text-balance",
            titleClassName,
          )}
        >
          {title}
        </h2>
      </div>
      {aside}
    </div>
  );
}
