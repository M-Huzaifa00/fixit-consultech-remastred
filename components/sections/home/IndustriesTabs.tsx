"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { industryTabs } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

function barColour(index: number, count: number) {
  if (index === count - 1) return "bg-pos";
  if (index >= count - 4) return "bg-brand";
  return "bg-sky-300";
}

export function IndustriesTabs() {
  const [activeId, setActiveId] = useState(industryTabs[0].id);
  // Only animate panel swaps the user triggers, never the server-rendered first paint.
  const [hasSwitched, setHasSwitched] = useState(false);
  const select = (id: string) => {
    setHasSwitched(true);
    setActiveId(id);
  };
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const active = industryTabs.find((tab) => tab.id === activeId) ?? industryTabs[0];
  const activeIndex = industryTabs.indexOf(active);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = industryTabs.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: activeIndex === last ? 0 : activeIndex + 1,
      ArrowLeft: activeIndex === 0 ? last : activeIndex - 1,
      Home: 0,
      End: last,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(industryTabs[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="industries-heading" className="bg-white">
      <Container className="py-section">
        <div className="mb-7 flex max-w-170 flex-col gap-4">
          <Eyebrow as="div">Industries</Eyebrow>
          <h2 id="industries-heading" className="m-0 font-display text-section font-semibold leading-106 tracking-tight text-navy">
            Specialists in how your industry makes money.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Industries"
          onKeyDown={onKeyDown}
          className="mb-6 flex gap-2 overflow-x-auto pb-1"
        >
          {industryTabs.map((tab, i) => {
            const selected = tab.id === active.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`industry-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls="industry-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(tab.id)}
                className={cn(
                  "min-h-11 flex-none whitespace-nowrap rounded-full border px-4.5 text-15 font-semibold transition-colors duration-250",
                  selected ? "border-brand bg-brand text-white" : "border-gray-300 bg-white text-gray-700 hover:border-gray-400",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <motion.div
          key={active.id}
          id="industry-panel"
          role="tabpanel"
          aria-labelledby={`industry-tab-${active.id}`}
          initial={hasSwitched ? { opacity: 0.3, y: 10 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          className="flex flex-wrap items-center gap-[clamp(1.75rem,4vw,3.5rem)] rounded-28 bg-sky-50 p-[clamp(1rem,3vw,2.25rem)]"
        >
          <div className="relative min-w-0 flex-[1.1_1_440px] pb-37.5 md:pb-10">
            <PhotoSlot scene={active.scene} label={active.photo} ratio="aspect-[4/3]" className="rounded-20" />
            <div className="absolute right-3 bottom-0 w-[calc(100%-1.5rem)] rounded-18 border border-gray-200 bg-white px-4.5 py-4 shadow-pop md:-right-5 md:w-70">
              <div className="text-12 text-gray-500">{active.metricLabel}</div>
              <div className="mt-0.5 flex items-baseline gap-2.5">
                <span className="font-display text-30 font-semibold tabular-nums tracking-snug">{active.metricValue}</span>
                <span className="text-12 font-semibold text-pos-700">{active.metricDelta}</span>
              </div>
              <div aria-hidden="true" className="mt-2.5 flex h-11 items-end gap-1">
                {active.bars.map((height, i) => (
                  <span
                    key={i}
                    className={cn("flex-1 rounded-3", barColour(i, active.bars.length))}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
              <dl className="m-0 mt-2.5 flex flex-col">
                {active.rows.map((row) => (
                  <div key={row.key} className="flex justify-between border-t border-gray-100 py-1.75 text-13">
                    <dt className="text-gray-600">{row.key}</dt>
                    <dd className="m-0 font-semibold tabular-nums">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4.5 p-[clamp(0rem,1vw,0.75rem)]">
            <span className="self-start rounded-full bg-white px-3 py-1 text-13 font-semibold text-brand-700">{active.label}</span>
            <h3 className="m-0 font-display text-panel font-semibold leading-120 tracking-heading text-navy">{active.title}</h3>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {active.pains.map((pain) => (
                <li key={pain} className="flex gap-3 text-16 leading-150 text-gray-700">
                  <span aria-hidden="true" className="inline-flex size-6 flex-none items-center justify-center rounded-8 bg-white text-brand">
                    <Check size={14} strokeWidth={2.4} />
                  </span>
                  {pain}
                </li>
              ))}
            </ul>
            <Link
              href={routes.saas}
              className="lift inline-flex min-h-12 items-center gap-2 self-start rounded-12 bg-navy px-5 font-semibold text-white no-underline transition-colors hover:bg-navy-700"
            >
              Explore {active.label}
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} />
            </Link>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
