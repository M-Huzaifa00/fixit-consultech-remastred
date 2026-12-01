import { ArrowRight, Building2, Calendar, Globe, Users } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { stats } from "@/data/home";
import { offices } from "@/data/navigation";
import { CountUp } from "@/components/ui/CountUp";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

const barHeights = ["h-[30%] bg-white/35", "h-[45%] bg-white/45", "h-[58%] bg-white/60", "h-[78%] bg-white/80", "h-full bg-mint"];

const avatarStack = [
  { label: "CPA", className: "bg-sky-50 text-9 text-brand-700" },
  { label: "CFO", className: "bg-sky-100 text-9 text-brand-700" },
  { label: "TAX", className: "bg-sky-300 text-9 text-navy" },
  { label: "+", className: "bg-mint text-12 text-navy" },
];

/** Small illustration in the top-right of each stat tile. */
const tileVisuals: ReactNode[] = [
  <span key="bars" aria-hidden="true" className="flex h-8.5 items-end gap-0.75">
    {barHeights.map((bar) => (
      <span key={bar} className={cn("w-1.5 rounded-2", bar)} />
    ))}
  </span>,
  <span key="people" aria-hidden="true" className="flex">
    {avatarStack.map((a, i) => (
      <span
        key={a.label}
        className={cn(
          "inline-flex size-7 items-center justify-center rounded-full border-2 border-brand-700 font-extrabold",
          a.className,
          i > 0 && "-ml-2",
        )}
      >
        {a.label}
      </span>
    ))}
  </span>,
  <span key="timeline" aria-hidden="true" className="flex max-w-35 flex-1 flex-col gap-1.25">
    <span className="relative h-0.5 rounded-2 bg-white/30">
      <span className="absolute -top-1 left-0 size-2.5 rounded-full bg-white" />
      <span className="absolute -top-0.5 left-[33%] size-1.5 rounded-full bg-white/60" />
      <span className="absolute -top-0.5 left-[66%] size-1.5 rounded-full bg-white/60" />
      <span className="absolute -top-1 right-0 size-2.5 rounded-full bg-mint" />
    </span>
    <span className="flex justify-between text-10 font-semibold text-white">
      <span>2016</span>
      <span>Today</span>
    </span>
  </span>,
  <span key="offices" className="flex max-w-42.5 flex-wrap justify-end gap-1">
    {offices.map((office) => (
      <span key={office.shortCity} className="whitespace-nowrap rounded-full bg-white/16 px-2 py-0.75 text-11 font-semibold">
        {office.shortCity}
      </span>
    ))}
  </span>,
];

const tileIcons = [Building2, Users, Calendar, Globe];

export function StatsPanel() {
  return (
    <section aria-labelledby="stats-heading" className="bg-white px-[clamp(0.75rem,2.5vw,2rem)] pt-2 pb-[clamp(3rem,6vw,5.5rem)]">
      <div className="relative mx-auto max-w-wide overflow-hidden rounded-24 bg-stats text-white shadow-stats md:rounded-32">
        <div aria-hidden="true" className="bg-stats-glow absolute inset-0" />
        <div aria-hidden="true" className="bg-stats-dots absolute inset-0" />

        <div className="relative grid grid-cols-1 items-center gap-[clamp(1.5rem,3.5vw,3rem)] p-[clamp(1.75rem,4vw,3.5rem)] split:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)]">
          <div className="flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 self-start rounded-full border border-white/22 bg-navy/28 px-3 py-1.25 text-12 font-semibold uppercase tracking-wide">
              <span aria-hidden="true" className="size-1.75 animate-pulse-ring rounded-full bg-mint" />
              {stats.badge}
            </span>
            <h2
              id="stats-heading"
              className="m-0 font-display text-stats font-semibold leading-108 tracking-tight text-white text-balance"
            >
              {stats.title}
            </h2>
            <p className="m-0 max-w-95 text-16 leading-160 text-white">{stats.body}</p>
            <Link
              href={stats.cta.href}
              className="inline-flex min-h-11 items-center gap-2 self-start rounded-10 bg-white px-4 text-15 font-semibold text-brand-700 no-underline transition-colors hover:bg-sky-50"
            >
              {stats.cta.label}
              <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} />
            </Link>
          </div>

          <ul className="m-0 grid list-none grid-cols-1 gap-3.5 p-0 md:grid-cols-2">
            {stats.tiles.map((tile, i) => (
              <li key={tile.label}>
                <Reveal index={i} className="h-full">
                  <div className="lift flex h-full flex-col gap-3.5 rounded-20 border border-white/18 bg-navy/20 p-5 backdrop-blur-[6px]">
                    <div className="flex items-start justify-between gap-3">
                      <IconTile icon={tileIcons[i]} tone="frost" size="custom" className="size-9.5 rounded-11" iconSize={18} strokeWidth={1.75} />
                      {tileVisuals[i]}
                    </div>
                    <div>
                      <div className="font-display text-stat font-semibold leading-none tracking-hero tabular-nums">
                        <CountUp
                          from={tile.from}
                          to={tile.to}
                          format={tile.thousands ? "thousands" : "integer"}
                          suffix={tile.suffix}
                        />
                      </div>
                      <div className="mt-2 text-14 text-white">{tile.label}</div>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
