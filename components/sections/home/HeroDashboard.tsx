import { Check, ChartLine, FileText, LayoutGrid, Lock, MessageSquare } from "lucide-react";
import type { CSSProperties } from "react";
import { heroDashboard } from "@/data/home";
import { CountUp } from "@/components/ui/CountUp";
import { LogoMark } from "@/components/ui/LogoMark";
import { cn } from "@/lib/cn";
import { CloseCounter } from "./CloseCounter";

const TICK_START = 1800;
const TICK_STEP = 600;

/** Product mock-up in the hero: a live finance dashboard window. */
export function HeroDashboard({ style }: { style?: CSSProperties }) {
  const d = heroDashboard;
  return (
    <div
      className="animate-hero-in relative overflow-hidden rounded-20 bg-white text-gray-900 shadow-window md:-mb-18"
      style={style}
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-3 border-b border-gray-200 bg-gray-50 px-3.5 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-gray-300" />
          <span className="size-2.5 rounded-full bg-gray-300" />
          <span className="size-2.5 rounded-full bg-gray-300" />
        </span>
        <span className="flex flex-1 justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-8 border border-gray-200 bg-white px-3 py-1 text-12 text-gray-500">
            <Lock aria-hidden="true" size={11} strokeWidth={2.4} className="text-pos" />
            {d.url}
          </span>
        </span>
        <span aria-hidden="true" className="w-10.5" />
      </div>

      <div className="flex">
        {/* App sidebar (tablet and up) */}
        <div aria-hidden="true" className="hidden w-14 flex-none flex-col items-center gap-3 bg-navy py-4 md:flex">
          <LogoMark size={26} />
          <span className="inline-flex size-8.5 items-center justify-center rounded-9 bg-sky-400/18 text-sky-400">
            <LayoutGrid size={16} strokeWidth={2} />
          </span>
          {[ChartLine, FileText, MessageSquare].map((Icon, i) => (
            <span key={i} className="inline-flex size-8.5 items-center justify-center rounded-9 text-gray-400">
              <Icon size={16} strokeWidth={2} />
            </span>
          ))}
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-3.5 bg-white p-4.5">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div>
              <div className="text-12 text-gray-500">Overview</div>
              <div className="font-display text-18 font-semibold">{d.period}</div>
            </div>
            <span className="inline-flex items-center gap-1.75 rounded-full bg-pos-50 px-2.5 py-1.25 text-12 font-semibold text-pos-700">
              <span aria-hidden="true" className="size-1.75 animate-pulse-ring rounded-full bg-pos" />
              {d.status}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {d.kpis.map((kpi) => (
              <div
                key={kpi.label}
                className={cn("rounded-12 p-3", kpi.highlight ? "bg-navy text-white" : "border border-gray-200")}
              >
                <div className={cn("text-11", kpi.highlight ? "text-fog" : "text-gray-500")}>{kpi.label}</div>
                <div className="font-display text-15 font-semibold tabular-nums md:text-20">
                  <CountUp
                    to={kpi.value}
                    prefix="$"
                    format={kpi.format === "k" ? "k1" : "m2"}
                    trigger="mount"
                    delay={0.58}
                    duration={1.5}
                  />
                </div>
                <div className={cn("text-11 font-semibold", kpi.highlight ? "text-mint" : "text-pos-700")}>{kpi.delta}</div>
              </div>
            ))}
          </div>

          <div className="rounded-14 border border-gray-200 p-3.5">
            <div className="flex items-center justify-between text-12">
              <span className="font-semibold text-gray-900">Revenue vs. expenses</span>
              <span className="inline-flex gap-3 text-gray-500">
                <span className="inline-flex items-center gap-1.25">
                  <span aria-hidden="true" className="h-0.75 w-2.5 rounded-2 bg-brand" />
                  Revenue
                </span>
                <span className="inline-flex items-center gap-1.25">
                  <span aria-hidden="true" className="h-0.75 w-2.5 rounded-2 bg-gray-400" />
                  Expenses
                </span>
              </span>
            </div>
            <svg
              viewBox="0 0 460 150"
              className="mt-2.5 block h-auto w-full"
              role="img"
              aria-label="Revenue rising faster than expenses over twelve months"
            >
              <defs>
                <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" className="[stop-color:var(--color-brand)]" stopOpacity="0.22" />
                  <stop offset="100%" className="[stop-color:var(--color-brand)]" stopOpacity="0" />
                </linearGradient>
              </defs>
              <line x1="0" y1="37" x2="460" y2="37" className="stroke-gray-100" />
              <line x1="0" y1="75" x2="460" y2="75" className="stroke-gray-100" />
              <line x1="0" y1="113" x2="460" y2="113" className="stroke-gray-100" />
              <path
                className="animate-fade-in [animation-delay:1300ms]"
                d="M0 118 C 40 112, 70 114, 105 104 S 170 92, 210 86 S 280 70, 315 60 S 390 40, 460 22 L 460 150 L 0 150 Z"
                fill="url(#hero-area)"
              />
              <path
                className="animate-fade-in stroke-gray-400 [animation-delay:1300ms]"
                d="M0 124 C 40 122, 70 120, 105 116 S 170 110, 210 108 S 280 100, 315 96 S 390 90, 460 84"
                fill="none"
                strokeWidth="2"
                strokeDasharray="4 5"
                strokeLinecap="round"
              />
              <path
                className="draw-path animate-draw stroke-brand [animation-delay:770ms]"
                pathLength={1}
                d="M0 118 C 40 112, 70 114, 105 104 S 170 92, 210 86 S 280 70, 315 60 S 390 40, 460 22"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle
                className="animate-fade-in fill-white stroke-brand [animation-delay:1300ms]"
                cx="460"
                cy="22"
                r="5"
                strokeWidth="3"
              />
            </svg>
            <div aria-hidden="true" className="mt-1 flex justify-between text-10 text-gray-500">
              {d.months.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
            <div className="rounded-14 border border-gray-200 px-3.5 py-3">
              <div className="mb-1.5 flex justify-between text-12">
                <span className="font-semibold">Month-end close</span>
                <CloseCounter total={d.close.length} start={TICK_START} step={TICK_STEP} />
              </div>
              <ul className="m-0 list-none p-0">
                {d.close.map((task, i) => {
                  const delay = { animationDelay: `${TICK_START + i * TICK_STEP}ms` };
                  return (
                    <li key={task} className="animate-tick-text flex items-center gap-2 py-1 text-12 text-gray-700" style={delay}>
                      <span
                        aria-hidden="true"
                        className="animate-tick box-border inline-flex size-4 items-center justify-center rounded-full border-2 border-pos bg-pos text-white"
                        style={delay}
                      >
                        <Check size={9} strokeWidth={3.6} />
                      </span>
                      {task}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="hidden rounded-14 bg-sky-50 px-3.5 py-3 md:block">
              <div className="mb-2 text-12 font-semibold text-gray-900">Coming up</div>
              {d.upcoming.map((item, i) => (
                <div
                  key={item.label}
                  className={cn(
                    "flex items-center gap-2 py-1.5 text-12 text-gray-700",
                    i < d.upcoming.length - 1 && "border-b border-sky-100",
                  )}
                >
                  <span className="w-7.5 rounded-6 bg-white py-0.5 text-center text-10 font-bold text-brand-700">{item.date}</span>
                  {item.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
