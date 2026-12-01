"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

type TocItem = { id: string; label: string };

/** Sticky "On this page" navigation that highlights the section being read. */
export function ArticleToc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const headings = items.map((item) => document.getElementById(item.id)).filter((el): el is HTMLElement => !!el);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-10% 0px -70% 0px" },
    );
    headings.forEach((h) => observer.observe(h));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav aria-label="On this page" className="sticky top-6 hidden flex-[0_1_240px] lg:block">
      <div className="mb-3 text-12 font-semibold uppercase tracking-caps text-slate-500">On this page</div>
      <ol className="m-0 list-none border-l-2 border-slate-200 p-0">
        {items.map((item) => {
          const on = item.id === active;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={on ? "location" : undefined}
                onClick={() => setActive(item.id)}
                className={cn(
                  "-ml-0.5 flex min-h-10 items-center border-l-2 px-3.5 text-14 no-underline transition-colors",
                  on ? "border-indigo-600 font-semibold text-ink" : "border-transparent text-slate-600 hover:text-ink",
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ol>
      <Link
        href={routes.consultation}
        className="mt-7 flex flex-col gap-2 rounded-16 bg-ink-800 p-4.5 text-slate-50 no-underline transition-colors hover:bg-ink"
      >
        <span className="font-semibold">Raising soon?</span>
        <span className="text-13 leading-150 text-slate-300">Get a free diligence-readiness review.</span>
        <span className="text-13 font-semibold text-indigo-200">Book a call →</span>
      </Link>
    </nav>
  );
}
