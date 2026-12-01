import { Check } from "lucide-react";
import { cn } from "@/lib/cn";

type CheckListProps = {
  items: string[];
  /** Colour of the tick, e.g. "text-brand". */
  iconClassName?: string;
  iconSize?: number;
  strokeWidth?: number;
  className?: string;
  itemClassName?: string;
};

/** Vertical list with a tick before each item (homepage style). */
export function CheckList({
  items,
  iconClassName = "text-brand",
  iconSize = 20,
  strokeWidth = 2,
  className,
  itemClassName,
}: CheckListProps) {
  return (
    <ul className={cn("m-0 flex list-none flex-col p-0", className)}>
      {items.map((item) => (
        <li key={item} className={cn("flex gap-2.5", itemClassName)}>
          <Check aria-hidden="true" size={iconSize} strokeWidth={strokeWidth} className={cn("mt-0.5 flex-none", iconClassName)} />
          {item}
        </li>
      ))}
    </ul>
  );
}

type TickListProps = {
  items: string[];
  className?: string;
  /** Tick colour class (border colour). */
  tickClassName?: string;
};

/** Inner-page style list: a drawn CSS tick (rotated border) before each line. */
export function TickList({ items, className, tickClassName = "border-indigo-600" }: TickListProps) {
  return (
    <ul className={cn("m-0 flex list-none flex-col gap-3 p-0", className)}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-16 leading-150 text-slate-700">
          <span
            aria-hidden="true"
            className={cn("mx-1.5 mt-1 h-2.75 w-1.5 flex-none rotate-45 border-b-2 border-r-2", tickClassName)}
          />
          {item}
        </li>
      ))}
    </ul>
  );
}
