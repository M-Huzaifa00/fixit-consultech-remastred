"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { reports } from "@/data/bookkeeping";
import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/cn";

/** Sample monthly reporting pack with tabbed statements. */
export function ReportTabs() {
  const [activeId, setActiveId] = useState(reports[0].id);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const report = reports.find((r) => r.id === activeId) ?? reports[0];
  const index = reports.indexOf(report);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = reports.length - 1;
    const map: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    const next = map[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActiveId(reports[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div className="overflow-hidden rounded-20 border border-slate-200 bg-white shadow-panel-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-4">
        <div role="tablist" aria-label="Report" onKeyDown={onKeyDown} className="flex gap-1 rounded-10 bg-slate-100 p-1">
          {reports.map((r, i) => {
            const selected = r.id === report.id;
            return (
              <button
                key={r.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`report-tab-${r.id}`}
                aria-selected={selected}
                aria-controls="report-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(r.id)}
                className={cn(
                  "min-h-9 rounded-8 border-none px-3 text-13 font-semibold transition-colors",
                  selected ? "bg-white text-ink shadow-tab" : "bg-transparent text-slate-600 hover:text-ink",
                )}
              >
                {r.tab}
              </button>
            );
          })}
        </div>
        <span className="text-12 text-slate-500">Sample report · Oct 2026</span>
      </div>

      <div id="report-panel" role="tabpanel" aria-labelledby={`report-tab-${report.id}`}>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-120 border-collapse text-14 tabular-nums">
            <caption className="sr-only">{report.title}, September and October 2026</caption>
            <thead>
              <tr className="border-b border-slate-100 text-12 font-semibold text-slate-500">
                <th scope="col" className="py-2.75 pl-5 text-left font-semibold">
                  {report.title}
                </th>
                <th scope="col" className="py-2.75 text-right font-semibold">
                  Sep
                </th>
                <th scope="col" className="py-2.75 pr-5 text-right font-semibold">
                  Oct
                </th>
              </tr>
            </thead>
            <tbody>
              {report.rows.map((row) => (
                <tr
                  key={row.label}
                  className={cn("border-b border-slate-100", row.total ? "bg-slate-50 font-bold" : "font-normal")}
                >
                  <th scope="row" className={cn("py-2.75 text-left font-[inherit]", row.indent ? "pl-8.5" : "pl-5")}>
                    {row.label}
                  </th>
                  <td className="py-2.75 text-right">{row.sep}</td>
                  <td className="py-2.75 pr-5 text-right">{row.oct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-start gap-2.5 border-t border-slate-200 bg-slate-50 px-5 py-4 text-13 leading-150 text-slate-700">
          <Chip tone="indigo" className="flex-none">
            Note
          </Chip>
          {report.note}
        </div>
      </div>
    </div>
  );
}
