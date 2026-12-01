import { BookOpen, ChartLine, Check, Cloud, FileText, Plug } from "lucide-react";
import Link from "next/link";
import { connectedSystems, reconciliations, taxCalendar } from "@/data/home";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { IconTile } from "@/components/ui/IconTile";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

const cardTitle = "m-0 font-display font-semibold";

function BookkeepingCard() {
  return (
    <article className="lift flex h-full flex-col gap-4.5 rounded-24 border border-gray-200 bg-white p-7 shadow-xs">
      <div className="flex items-center gap-3">
        <IconTile icon={BookOpen} />
        <h3 className={cn(cardTitle, "text-24 tracking-subtle")}>Bookkeeping &amp; Reporting</h3>
      </div>
      <p className="m-0 text-16 leading-160 text-gray-600">
        Get your books in order. Monthly categorization, reconciliation and financial statements you can actually rely on.
      </p>
      <div className="flex flex-col gap-3 rounded-16 bg-gray-50 p-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: "Revenue", value: "$482.3K" },
            { label: "Expenses", value: "$386.2K" },
            { label: "Net", value: "$96.1K", positive: true },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-10 bg-white px-3 py-2.5">
              <div className="text-11 text-gray-500">{kpi.label}</div>
              <div className={cn("font-semibold tabular-nums", kpi.positive && "text-pos-700")}>{kpi.value}</div>
            </div>
          ))}
        </div>
        <div className="rounded-12 bg-white px-3.5 py-3">
          <div className="mb-2 flex justify-between text-13">
            <span className="font-semibold">October close</span>
            <span className="tabular-nums text-gray-500">92% complete</span>
          </div>
          <div
            role="progressbar"
            aria-label="October close progress"
            aria-valuenow={92}
            aria-valuemin={0}
            aria-valuemax={100}
            className="h-1.5 overflow-hidden rounded-full bg-sky-50"
          >
            <div className="h-full w-[92%] bg-brand" />
          </div>
          <ul className="m-0 list-none p-0">
            {reconciliations.map((r) => (
              <li key={r.name} className="mt-2 flex items-center justify-between gap-3 border-t border-gray-100 pt-2 text-13">
                <span className="min-w-0 truncate text-gray-700">{r.name}</span>
                <Chip tone={r.tone} dot size="sm">
                  {r.status}
                </Chip>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <ArrowLink href={routes.bookkeeping} className="mt-auto text-brand">
        Learn more<span className="sr-only"> about Bookkeeping &amp; Reporting</span>
      </ArrowLink>
    </article>
  );
}

function CfoCard() {
  return (
    <article className="lift flex h-full flex-col gap-4.5 rounded-24 border border-sky-100 bg-sky-50 p-7">
      <div className="relative mb-4.5">
        <PhotoSlot
          scene="meeting"
          ratio="aspect-video"
          className="rounded-16"
          label="Fractional CFO walking a founder through a 12-month forecast"
        />
        <div className="absolute right-3.5 -bottom-5.5 w-47.5 rounded-14 bg-white px-3.5 py-3 shadow-chart md:w-57.5">
          <div className="flex justify-between text-11 text-gray-500">
            <span className="font-semibold text-gray-900">Cash forecast</span>
            <span>12 mo</span>
          </div>
          <svg
            viewBox="0 0 200 60"
            className="mt-1.5 block h-auto w-full"
            role="img"
            aria-label="Cash forecast: actual line then dashed forecast range"
          >
            <path d="M120 22 L140 21 L160 22 L180 24 L200 25 L200 44 L180 41 L160 38 L140 35 L120 30 Z" className="fill-sky-50" />
            <path
              d="M0 14 L20 17 L40 16 L60 21 L80 23 L100 25 L120 26"
              fill="none"
              className="stroke-brand"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M120 26 L140 28 L160 30 L180 32 L200 34"
              fill="none"
              className="stroke-pos"
              strokeWidth="2.4"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
          </svg>
          <div className="mt-1 flex justify-between text-12">
            <span className="text-gray-500">Runway</span>
            <strong className="tabular-nums">18 months</strong>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <IconTile icon={ChartLine} tone="white" />
        <h3 className={cn(cardTitle, "text-24 tracking-subtle")}>CFO &amp; Advisory</h3>
      </div>
      <p className="m-0 text-16 leading-160 text-gray-600">
        Plan with confidence. Forecasting, budgeting and board-ready reporting, with real-time insight between meetings.
      </p>
      <ArrowLink href={routes.bookkeeping} className="mt-auto text-brand-700">
        Learn more<span className="sr-only"> about CFO &amp; Advisory</span>
      </ArrowLink>
    </article>
  );
}

function TaxCard() {
  return (
    <article className="lift flex h-full flex-col gap-4 rounded-24 border border-gray-200 bg-white p-6">
      <IconTile icon={FileText} />
      <div>
        <h3 className={cn(cardTitle, "text-22")}>Tax Preparation &amp; Filing</h3>
        <p className="m-0 mt-2 text-15 leading-160 text-gray-600">Simplify your taxes. Federal, state and local compliance, on time.</p>
      </div>
      <div className="flex flex-col gap-2.5 rounded-16 bg-gray-50 px-4 py-3.5">
        <div className="text-12 font-semibold text-gray-500">2026 tax calendar</div>
        <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
          {taxCalendar.map((t) => (
            <li key={t.quarter} className="flex items-center gap-2.5 rounded-10 bg-white px-2.5 py-2 text-13">
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex size-5 flex-none items-center justify-center rounded-full",
                  t.done ? "bg-pos-50 text-pos-700" : "bg-sky-50 text-brand",
                )}
              >
                {t.done ? <Check size={11} strokeWidth={3} /> : <span className="size-1 rounded-full bg-current" />}
              </span>
              <span className="w-6.5 font-semibold">{t.quarter}</span>
              <span className="tabular-nums text-gray-500">{t.date}</span>
              <span className={cn("ml-auto font-semibold", t.done ? "text-pos-700" : "text-brand-700")}>{t.status}</span>
            </li>
          ))}
        </ul>
      </div>
      <ArrowLink href={routes.bookkeeping} className="mt-auto text-brand">
        Learn more<span className="sr-only"> about Tax Preparation &amp; Filing</span>
      </ArrowLink>
    </article>
  );
}

function SystemsCard() {
  return (
    <article className="lift flex h-full flex-col gap-4 rounded-24 border border-gray-200 bg-gray-50 p-6">
      <IconTile icon={Plug} tone="white" />
      <div>
        <h3 className={cn(cardTitle, "text-22")}>Systems &amp; Cloud Setup</h3>
        <p className="m-0 mt-2 text-15 leading-160 text-gray-600">Get cloud-ready. Implementation, payroll and expense tools, and clean-ups.</p>
      </div>
      <ul className="relative m-0 flex list-none flex-col gap-2 rounded-16 bg-white p-3.5">
        {connectedSystems.map((s) => (
          <li key={s.name} className="flex items-center gap-2.5 px-1 py-1.5 text-14">
            <span
              aria-hidden="true"
              className="inline-flex size-8 items-center justify-center rounded-9 bg-sky-50 text-11 font-bold text-brand-700"
            >
              {s.mono}
            </span>
            <span className="font-semibold">{s.name}</span>
            <span className="ml-auto inline-flex items-center gap-1.5 text-12 font-semibold text-pos-700">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-pos" />
              Synced
            </span>
          </li>
        ))}
      </ul>
      <ArrowLink href={routes.bookkeeping} className="mt-auto text-brand">
        Learn more<span className="sr-only"> about Systems &amp; Cloud Setup</span>
      </ArrowLink>
    </article>
  );
}

function CloudCard() {
  return (
    <article className="lift bg-navy-card relative flex h-full flex-col gap-4 overflow-hidden rounded-24 p-6 text-white shadow-navy-card">
      <IconTile icon={Cloud} tone="glass" />
      <div>
        <h3 className={cn(cardTitle, "text-22 text-white")}>Cloud-based Accounting</h3>
        <p className="m-0 mt-2 text-15 leading-160 text-fog-100">Access your numbers anywhere, on any device, always current.</p>
      </div>
      <div className="rounded-16 border border-white/12 bg-white/6 p-3.5">
        <div className="flex justify-between text-12 text-fog">
          <span>Cash on hand</span>
          <span>Updated 2 min ago</span>
        </div>
        <div className="mt-1 font-display text-26 font-semibold tabular-nums">$1,240,580</div>
        <svg viewBox="0 0 200 44" preserveAspectRatio="none" className="mt-1.5 block h-11 w-full" aria-hidden="true">
          <path d="M0 34 L25 30 L50 32 L75 23 L100 25 L125 16 L150 18 L175 10 L200 6 L200 44 L0 44 Z" className="fill-mint/14" />
          <path
            d="M0 34 L25 30 L50 32 L75 23 L100 25 L125 16 L150 18 L175 10 L200 6"
            fill="none"
            className="stroke-mint"
            strokeWidth="2.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="mt-2.5 flex gap-2 text-11">
          <span className="rounded-full bg-mint/14 px-2 py-0.75 font-semibold text-mint">+8.2% MoM</span>
          <span className="rounded-full bg-sky-400/14 px-2 py-0.75 font-semibold text-sky-400">3 accounts</span>
        </div>
      </div>
      <ArrowLink href={routes.bookkeeping} className="mt-auto text-white">
        Learn more<span className="sr-only"> about Cloud-based Accounting</span>
      </ArrowLink>
    </article>
  );
}

export function ServicesBento() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-white">
      <Container className="py-section">
        <SectionIntro
          id="services-heading"
          eyebrow="01 · What we do"
          title="Everything finance. One partner."
          className="mb-11"
          aside={
            <p className="m-0 max-w-105 text-17 leading-160 text-gray-600">
              Start with the service you need today. Add the rest as you grow, with the same team.
            </p>
          }
        />

        <div className="grid grid-cols-1 gap-5 split:grid-cols-6">
          <Reveal index={0} className="split:col-span-3">
            <BookkeepingCard />
          </Reveal>
          <Reveal index={1} className="split:col-span-3">
            <CfoCard />
          </Reveal>
          <Reveal index={2} className="split:col-span-2">
            <TaxCard />
          </Reveal>
          <Reveal index={3} className="split:col-span-2">
            <SystemsCard />
          </Reveal>
          <Reveal index={4} className="split:col-span-2">
            <CloudCard />
          </Reveal>
        </div>

        <p className="m-0 mt-8 text-center text-16 text-gray-600">
          Not sure what you need?{" "}
          <Link href={routes.consultation} className="font-semibold text-brand underline-offset-3 hover:underline">
            Book a free consultation
          </Link>{" "}
          and we’ll scope it with you.
        </p>
      </Container>
    </section>
  );
}
