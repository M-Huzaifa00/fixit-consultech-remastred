import Link from "next/link";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types";

type BreadcrumbProps = {
  items: NavLink[];
  current: string;
  /** Light text for dark heroes. */
  inverted?: boolean;
  className?: string;
};

export function Breadcrumb({ items, current, inverted, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className={cn("m-0 flex list-none flex-wrap gap-2 p-0 text-14", inverted ? "text-slate-400" : "text-slate-500")}>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <Link
              href={item.href}
              className={cn("no-underline hover:underline", inverted ? "text-slate-300" : "text-slate-600")}
            >
              {item.label}
            </Link>
            <span aria-hidden="true" className={inverted ? "text-slate-500" : "text-slate-300"}>
              /
            </span>
          </li>
        ))}
        <li aria-current="page">{current}</li>
      </ol>
    </nav>
  );
}
