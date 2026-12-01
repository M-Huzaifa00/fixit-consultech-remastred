import { Check, X } from "lucide-react";
import { comparisonColumns, comparisonRows } from "@/data/home";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import type { ComparisonCell } from "@/types";

function CellContent({ cell }: { cell: ComparisonCell }) {
  return (
    <span className="flex items-start gap-2">
      {cell.mark === "yes" && <Check aria-hidden="true" size={18} strokeWidth={2.4} className="flex-none text-brand" />}
      {cell.mark === "no" && <X aria-hidden="true" size={18} strokeWidth={2} className="flex-none text-gray-400" />}
      {cell.mark !== "none" && <span className="sr-only">{cell.mark === "yes" ? "Yes: " : "No: "}</span>}
      <span>{cell.text}</span>
    </span>
  );
}

const highlight = "border-x border-sky-300 bg-sky-50";

export function Comparison() {
  return (
    <section aria-labelledby="compare-heading" className="bg-white">
      <Container className="py-section">
        <div className="mb-10 flex max-w-170 flex-col gap-4">
          <Eyebrow as="div">Compare</Eyebrow>
          <h2 id="compare-heading" className="m-0 font-display text-section font-semibold leading-106 tracking-tight text-navy">
            Why teams switch to FixIT.
          </h2>
        </div>

        <div
          role="region"
          aria-labelledby="compare-heading"
          tabIndex={0}
          className="relative overflow-x-auto rounded-20 border border-gray-200"
        >
          <table className="w-full min-w-215 table-fixed border-collapse text-left">
            <caption className="sr-only">FixIT compared with spreadsheets, a local CPA and an in-house hire</caption>
            <colgroup>
              <col className="w-[23.8%]" />
              <col />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr className="border-b border-gray-200">
                <th scope="col" className="px-6 py-5.5 align-bottom text-13 font-medium text-gray-500">
                  Compare
                </th>
                <th scope="col" className={cn(highlight, "border-t-3 border-t-brand px-5 py-4.5 align-bottom")}>
                  <span className="flex flex-col items-start gap-1.5">
                    <span className="rounded-full bg-brand px-2 py-0.5 text-11 font-semibold tracking-badge text-white">Recommended</span>
                    <span className="text-16 font-bold text-navy">FixIT Consul-Tech</span>
                  </span>
                </th>
                {comparisonColumns.map((column) => (
                  <th key={column} scope="col" className="px-5 py-5.5 align-bottom text-15 font-semibold text-gray-900">
                    {column}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, ri) => (
                <tr key={row.label} className={cn(ri < comparisonRows.length - 1 && "border-b border-gray-200")}>
                  <th scope="row" className="px-6 py-4.5 align-top text-15 font-semibold text-gray-900">
                    {row.label}
                  </th>
                  {row.cells.map((cell, ci) => (
                    <td
                      key={ci}
                      className={cn(
                        "px-5 py-4.5 align-top text-14 leading-145",
                        ci === 0 ? cn(highlight, "font-semibold text-navy") : cell.mark === "no" ? "text-gray-500" : "text-gray-700",
                      )}
                    >
                      <CellContent cell={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink href={routes.consultation} className="lift">
            Talk to us about switching
          </ButtonLink>
          <span className="text-15 text-gray-500">We handle the move from your current provider.</span>
        </div>
      </Container>
    </section>
  );
}
