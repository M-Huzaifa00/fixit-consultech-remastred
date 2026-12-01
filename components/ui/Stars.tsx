import { cn } from "@/lib/cn";

type StarsProps = {
  className?: string;
  /** Decorative stars sit next to text that already states the rating. */
  decorative?: boolean;
};

export function Stars({ className, decorative }: StarsProps) {
  return (
    <span
      className={cn("text-star", className)}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-label": "5 out of 5 stars" })}
    >
      ★★★★★
    </span>
  );
}
