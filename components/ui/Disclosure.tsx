import { cn } from "@/lib/cn";
import type { FaqItem } from "@/types";

type DisclosureListProps = {
  items: FaqItem[];
  /** Index of the item open on load. */
  defaultOpen?: number;
  /** Close the list with a bottom rule (pricing, location pages). */
  bordered?: boolean;
  className?: string;
};

/**
 * FAQ list built on native <details>/<summary>: keyboard accessible and works
 * without JavaScript. Used on the inner-page templates.
 */
export function DisclosureList({ items, defaultOpen = 0, bordered, className }: DisclosureListProps) {
  return (
    <div className={className}>
      {items.map((item, i) => (
        <details
          key={item.question}
          open={i === defaultOpen}
          className={cn("group border-t border-slate-200", bordered && i === items.length - 1 && "border-b")}
        >
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-17 font-semibold text-ink [&::-webkit-details-marker]:hidden">
            {item.question}
            <span
              aria-hidden="true"
              className="inline-flex size-8 flex-none items-center justify-center rounded-full bg-slate-100 text-20 font-medium text-slate-700 group-open:bg-indigo-600 group-open:text-white"
            >
              <span className="group-open:hidden">+</span>
              <span className="hidden group-open:inline">–</span>
            </span>
          </summary>
          <p className="m-0 mb-5.5 mr-12 text-16 leading-165 text-slate-600">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
