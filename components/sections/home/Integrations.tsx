import { Check } from "lucide-react";
import type { CSSProperties } from "react";
import { integrationNodes } from "@/data/home";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { LogoMark } from "@/components/ui/LogoMark";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

const tileTone = {
  ledger: "bg-sky-50 text-brand-700",
  ops: "bg-pos-50 text-pos-700",
} as const;

const packetTone = {
  ledger: "bg-brand",
  ops: "bg-pos",
} as const;

/** Desktop: FixIT hub with tools orbiting it and data packets flowing in. Pauses on hover. */
function Orbit() {
  return (
    <div
      role="img"
      aria-label="FixIT at the centre, connected to QuickBooks, Xero, NetSuite, payroll platforms and expense tools"
      className="pause-on-hover hidden min-w-0 flex-[1.3_1_560px] flex-col items-center gap-3.5 md:flex"
    >
      <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-navy px-3.5 py-1.75 text-12 font-semibold text-white">
        <span aria-hidden="true" className="size-1.75 animate-pulse-ring rounded-full bg-mint" />
        Bank feeds synced · 2 min ago
      </div>

      <div aria-hidden="true" className="relative aspect-square w-full max-w-150">
        <div className="bg-orbit-halo absolute top-1/2 left-1/2 size-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full" />
        <div className="absolute top-1/2 left-1/2 size-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-sky-200" />

        <div className="absolute inset-0 animate-orbit">
          <div className="absolute top-1/2 left-1/2 size-[72%] -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-dashed border-sky-300" />
          <svg viewBox="0 0 100 100" className="absolute inset-0 size-full overflow-visible">
            {integrationNodes.map((node) => (
              <line
                key={node.name}
                x1="50"
                y1="50"
                x2={node.x}
                y2={node.y}
                className="stroke-sky-500"
                strokeWidth="0.4"
                strokeDasharray="1.4 1"
              />
            ))}
          </svg>
          {integrationNodes.map((node, i) => (
            <span
              key={`packet-${node.name}`}
              className={cn("absolute -m-1 size-2 animate-packet rounded-full opacity-0 shadow-packet", packetTone[node.kind])}
              style={
                {
                  left: "50%",
                  top: "50%",
                  "--x": `${node.x}%`,
                  "--y": `${node.y}%`,
                  animationDelay: `${i * 560}ms`,
                } as CSSProperties
              }
            />
          ))}
          {integrationNodes.map((node) => (
            <div
              key={node.name}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              <div className="flex animate-orbit-reverse items-center gap-2.5 whitespace-nowrap rounded-16 border border-sky-100 bg-white py-2.5 pl-2.5 pr-3.5 shadow-node">
                <span className={cn("inline-flex size-9 items-center justify-center rounded-10 text-12 font-extrabold", tileTone[node.kind])}>
                  {node.mono}
                </span>
                <span>
                  <span className="block text-14 font-bold text-gray-900">{node.name}</span>
                  <span className="inline-flex items-center gap-1.25 text-11 font-semibold text-pos-700">
                    <span className="size-1.5 rounded-full bg-pos" />
                    {node.status}
                  </span>
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="absolute top-1/2 left-1/2 w-37.5 -translate-x-1/2 -translate-y-1/2">
          <span className="absolute -inset-2.5 animate-ping-soft rounded-30 border-2 border-brand/35 opacity-0" />
          <div className="bg-navy-feature relative rounded-24 px-3.5 py-4.5 text-center text-white shadow-hub">
            <LogoMark size={38} className="mx-auto block" />
            <div className="mt-2 text-15 font-bold">FixIT</div>
            <div className="text-11 text-fog-100">Your finance stack</div>
          </div>
        </div>
      </div>

      <div className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-sky-100 bg-white px-3.5 py-1.75 text-12 font-semibold text-gray-700">
        <Check aria-hidden="true" size={12} strokeWidth={3} className="text-pos" />
        Payroll journal posted to ledger
      </div>
    </div>
  );
}

/** Phones: the same ecosystem as a simple grid. */
function IntegrationGrid() {
  return (
    <ul className="m-0 grid flex-[1_1_100%] list-none grid-cols-2 gap-2.5 p-0 md:hidden">
      <li className="col-span-2 flex items-center justify-center gap-2.5 rounded-16 bg-navy p-3.5 font-bold text-white">
        <LogoMark size={28} />
        FixIT · your finance stack
      </li>
      {integrationNodes.map((node) => (
        <li key={node.name} className="flex items-center gap-2.5 rounded-14 border border-sky-100 bg-white p-3">
          <span
            aria-hidden="true"
            className={cn("inline-flex size-8 flex-none items-center justify-center rounded-9 text-11 font-extrabold", tileTone[node.kind])}
          >
            {node.mono}
          </span>
          <span className="text-13 font-bold text-gray-900">{node.name}</span>
        </li>
      ))}
    </ul>
  );
}

export function Integrations() {
  return (
    <section aria-labelledby="integrations-heading" className="overflow-hidden border-y border-sky-100 bg-sky-50">
      <Container className="flex flex-wrap items-center gap-[clamp(2rem,5vw,4.5rem)] py-section">
        <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-4.5">
          <Eyebrow as="div" tone="brandDark">
            Integrations
          </Eyebrow>
          <h2 id="integrations-heading" className="m-0 font-display text-section font-semibold leading-106 tracking-tight text-navy">
            Works with the tools you already use.
          </h2>
          <p className="m-0 text-17 leading-160 text-gray-600">
            Keep your stack. We connect it, clean it up and run it for you, so data flows from bank to books to board pack without
            re-keying.
          </p>
          <ul className="m-0 mt-1 flex list-none flex-col gap-2.5 p-0">
            <li className="flex items-center gap-2.5 text-15 text-gray-700">
              <span aria-hidden="true" className="size-2 flex-none rounded-full bg-brand" />
              Accounting platforms: QuickBooks, Xero, NetSuite
            </li>
            <li className="flex items-center gap-2.5 text-15 text-gray-700">
              <span aria-hidden="true" className="size-2 flex-none rounded-full bg-pos" />
              Payroll and expense platforms that connect to them
            </li>
          </ul>
          <ArrowLink href={routes.bookkeeping} className="text-brand-700">
            See all integrations
          </ArrowLink>
        </div>
        <Orbit />
        <IntegrationGrid />
      </Container>
    </section>
  );
}
