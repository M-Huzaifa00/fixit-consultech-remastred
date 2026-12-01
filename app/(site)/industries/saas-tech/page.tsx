import { Calendar, ChartLine, FileText, Shield } from "lucide-react";
import Link from "next/link";
import { InnerIntro, InnerSection, innerBody, innerCard, innerH3 } from "@/components/sections/inner/InnerSection";
import { CtaBand } from "@/components/sections/layout/CtaBand";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

export const metadata = pageMetadata({
  title: "Accounting for SaaS & Tech Companies",
  description:
    "Revenue recognition, SaaS metrics and investor-ready reporting for software companies from pre-seed to Series C. Finance that speaks ARR.",
  path: routes.saas,
});

const grid = "m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-5 p-0";
const metricLabel = "text-13 text-slate-500";
const metricValue = "mt-1 font-display text-32 font-semibold tracking-snug tabular-nums";
const metricNote = "m-0 mt-2 text-14 leading-160 text-slate-600";

const heroMetrics = [
  { label: "ARR", value: "$4.82M", delta: "+38% YoY" },
  { label: "Net revenue retention", value: "118%", delta: "+4 pts" },
  { label: "Gross margin", value: "78.4%", delta: "+1.2 pts" },
  { label: "Burn multiple", value: "1.3×", delta: "Improving" },
];

const problems = [
  { icon: Calendar, title: "Annual contracts, monthly confusion", body: "Cash-basis books overstate revenue in the month you bill and understate it everywhere else." },
  { icon: ChartLine, title: "Metrics nobody trusts", body: "MRR in the billing tool, churn in a spreadsheet, burn in your head. Investors notice." },
  { icon: Shield, title: "Diligence panic", body: "A term sheet arrives and the data room needs three years of clean, accrual-basis history." },
  { icon: FileText, title: "Credits left on the table", body: "R&D credits go unclaimed when engineering costs aren’t tracked the right way." },
];

const services = [
  { title: "Accrual bookkeeping", body: "Deferred revenue schedules, prepaid expenses and accruals, closed monthly.", cta: "Bookkeeping →" },
  { title: "Fractional CFO", body: "Driver-based forecasts, runway planning and board decks.", cta: "CFO & Advisory →" },
  { title: "Tax & R&D credits", body: "Federal and multi-state filing, plus R&D credit support.", cta: "Tax →" },
  { title: "Systems that scale", body: "QuickBooks today, NetSuite when you’re ready, with billing connected.", cta: "Systems →" },
];

const arrBars = ["h-[40%] bg-indigo-100", "h-[48%] bg-indigo-100", "h-[55%] bg-indigo-200", "h-[64%] bg-indigo-200", "h-[76%] bg-indigo-300", "h-full bg-indigo-600"];

export default function SaasIndustryPage() {
  return (
    <div className="text-ink">
      {/* Hero */}
      <section aria-labelledby="saas-heading" className="relative overflow-hidden bg-ink text-slate-50">
        <div aria-hidden="true" className="bg-saas-glow absolute -top-[20%] -right-[10%] h-175 w-225" />
        <Container className="relative pt-[clamp(2rem,5vw,3.5rem)] pb-[clamp(4rem,9vw,7rem)]">
          <Breadcrumb
            inverted
            className="mb-7"
            items={[
              { label: "Home", href: routes.home },
              { label: "Industries", href: routes.saas },
            ]}
            current="SaaS & Tech"
          />
          <div className="flex flex-wrap items-center gap-[clamp(2rem,5vw,4.5rem)]">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5.5">
              <Eyebrow tone="indigoLight">SaaS &amp; Tech</Eyebrow>
              <h1 id="saas-heading" className="m-0 font-display text-page font-semibold leading-105 tracking-tight text-white text-balance">
                Finance that speaks ARR.
              </h1>
              <p className="m-0 text-lead leading-160 text-slate-300">
                Revenue recognition, SaaS metrics and investor-ready reporting for software companies from pre-seed to Series C.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={routes.consultation} variant="indigo">
                  Book a free consultation
                </ButtonLink>
                <ButtonLink href="#metrics" variant="outlineLight">
                  See the metrics we track
                </ButtonLink>
              </div>
            </div>
            <div className="min-w-0 flex-[1_1_440px]">
              <div className="rounded-22 bg-white p-5.5 text-ink shadow-saas">
                <div className="flex flex-wrap items-center justify-between gap-2.5">
                  <div>
                    <div className={metricLabel}>SaaS metrics</div>
                    <div className="font-display text-19 font-semibold">October 2026</div>
                  </div>
                  <Chip tone="ok">Board-ready</Chip>
                </div>
                <dl className="m-0 mt-4 grid grid-cols-2 gap-2.5">
                  {heroMetrics.map((m) => (
                    <div key={m.label} className="flex flex-col rounded-14 bg-slate-50 p-3.5">
                      <dt className={metricLabel}>{m.label}</dt>
                      <dd className="m-0 mt-1 font-display text-26 font-semibold tracking-snug tabular-nums">{m.value}</dd>
                      <dd className="m-0 text-12 font-semibold text-emerald-700">{m.delta}</dd>
                    </div>
                  ))}
                </dl>
                <svg viewBox="0 0 420 110" className="mt-4 block h-auto w-full" role="img" aria-label="MRR growth area chart, rising over twelve months">
                  <path
                    d="M0 96 L38 92 L76 88 L114 84 L152 78 L190 74 L228 66 L266 58 L304 50 L342 38 L380 28 L420 16 L420 110 L0 110 Z"
                    className="fill-indigo-50"
                  />
                  <path
                    d="M0 96 L38 92 L76 88 L114 84 L152 78 L190 74 L228 66 L266 58 L304 50 L342 38 L380 28 L420 16"
                    fill="none"
                    className="stroke-indigo-600"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="mt-1 text-11 text-slate-500">Sample data</div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Problem */}
      <InnerSection labelledBy="saas-problem-heading">
        <InnerIntro id="saas-problem-heading" eyebrow="The problem" title="Generic bookkeeping breaks at SaaS scale." className="mb-11 max-w-180" />
        <ul className={grid}>
          {problems.map((p) => (
            <li key={p.title} className={innerCard}>
              <IconTile icon={p.icon} tone="indigo" strokeWidth={1.5} />
              <h3 className={cn(innerH3, "mt-4")}>{p.title}</h3>
              <p className={cn(innerBody, "mt-2")}>{p.body}</p>
            </li>
          ))}
        </ul>
      </InnerSection>

      {/* Tailored services */}
      <InnerSection alt labelledBy="saas-services-heading">
        <InnerIntro id="saas-services-heading" eyebrow="Tailored services" title="One team for your whole finance stack." className="mb-11 max-w-180" />
        <ul className={grid}>
          {services.map((s) => (
            <li key={s.title}>
              <Link
                href={routes.bookkeeping}
                className={cn(innerCard, "flex h-full flex-col gap-2.5 text-inherit no-underline transition-shadow hover:shadow-hover")}
              >
                <h3 className={innerH3}>{s.title}</h3>
                <p className={innerBody}>{s.body}</p>
                <span className="inline-flex min-h-11 items-center font-semibold text-indigo-700">{s.cta}</span>
              </Link>
            </li>
          ))}
        </ul>
      </InnerSection>

      {/* Metrics */}
      <InnerSection id="metrics" labelledBy="saas-metrics-heading">
        <div className="mb-11 flex flex-wrap items-end justify-between gap-5">
          <InnerIntro
            id="saas-metrics-heading"
            eyebrow="Metrics that matter"
            title="The numbers your board asks for, every month."
            className="max-w-170"
          />
          <span className="text-13 text-slate-500">Sample data shown</span>
        </div>
        <ul className={grid}>
          <li className={innerCard}>
            <div className={metricLabel}>ARR</div>
            <div className={metricValue}>$4.82M</div>
            <p className={metricNote}>Annual recurring revenue, reconciled to your billing system.</p>
            <div aria-hidden="true" className="mt-4 flex h-12 items-end gap-1">
              {arrBars.map((bar) => (
                <span key={bar} className={cn("flex-1 rounded-3", bar)} />
              ))}
            </div>
          </li>
          <li className={innerCard}>
            <div className={metricLabel}>MRR movement</div>
            <div className={metricValue}>+$31.4K</div>
            <p className={metricNote}>New, expansion, contraction and churn, broken out.</p>
            <dl className="m-0 mt-3.5 flex flex-col gap-1.5 text-12 tabular-nums">
              {[
                { k: "New", v: "+$22.0K", pos: true },
                { k: "Expansion", v: "+$14.8K", pos: true },
                { k: "Churn", v: "−$5.4K", pos: false },
              ].map((row) => (
                <div key={row.k} className="flex justify-between">
                  <dt className="text-slate-600">{row.k}</dt>
                  <dd className={cn("m-0 font-semibold", row.pos ? "text-emerald-700" : "text-red-700")}>{row.v}</dd>
                </div>
              ))}
            </dl>
          </li>
          <li className={innerCard}>
            <div className={metricLabel}>Deferred revenue</div>
            <div className={metricValue}>$1.12M</div>
            <p className={metricNote}>Recognized on schedule, contract by contract.</p>
            <div aria-hidden="true" className="mt-4.5 flex h-2.5 overflow-hidden rounded-full bg-indigo-50">
              <span className="w-[42%] bg-indigo-600" />
              <span className="w-[30%] bg-indigo-400" />
              <span className="w-[28%] bg-indigo-200" />
            </div>
            <div className="mt-1.5 flex justify-between text-11 text-slate-500">
              <span>Next 3 mo</span>
              <span>3–6 mo</span>
              <span>6–12 mo</span>
            </div>
          </li>
          <li className={innerCard}>
            <div className={metricLabel}>R&amp;D tax credit</div>
            <div className={metricValue}>[$___]</div>
            <p className={metricNote}>Qualified research expenses tracked year-round.</p>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Chip tone="indigo">Tracking QREs</Chip>
              <Chip tone="ok">Filed with return</Chip>
            </div>
          </li>
        </ul>
      </InnerSection>

      {/* Case study */}
      <InnerSection alt labelledBy="saas-case-heading">
        <article className="flex flex-wrap gap-[clamp(1.75rem,4vw,3.5rem)] rounded-24 border border-slate-200 bg-white p-[clamp(1.5rem,4vw,3rem)]">
          <div className="flex min-w-0 flex-[1_1_320px] flex-col gap-4">
            <Chip tone="indigo" className="self-start">
              Case study · SaaS
            </Chip>
            <h2 id="saas-case-heading" className="m-0 font-display text-h2-case font-semibold leading-110 tracking-snug">
              Cast AI: finance support for a fast-growing SaaS team.
            </h2>
            <blockquote className="m-0 border-l-2 border-indigo-200 pl-4 text-16 leading-160 text-slate-700">
              “[Approved quote from Olena Lisiana, Director of Finance, on professionalism, communication and recommending FixIT for SaaS.]”
            </blockquote>
            <a href="#" className="inline-flex min-h-11 items-center self-start font-semibold text-indigo-700 no-underline hover:underline">
              Read the full story →
            </a>
          </div>
          <ol className="m-0 flex min-w-0 flex-[1.3_1_420px] list-none flex-col gap-3.5 p-0">
            <li className="rounded-16 border border-slate-200 bg-slate-50 p-5">
              <div className="text-12 font-semibold uppercase tracking-caps text-red-700">Problem</div>
              <p className={cn(innerBody, "mt-2")}>[Confirm with client: the finance challenge Cast AI faced.]</p>
            </li>
            <li className="rounded-16 border border-slate-200 bg-slate-50 p-5">
              <div className="text-12 font-semibold uppercase tracking-caps text-indigo-700">What we did</div>
              <p className={cn(innerBody, "mt-2")}>[Confirm with client: services delivered and how the team worked.]</p>
            </li>
            <li className="rounded-16 border border-slate-200 bg-slate-50 p-5">
              <div className="text-12 font-semibold uppercase tracking-caps text-emerald-700">Result</div>
              <div className="mt-2.5 flex flex-wrap gap-3">
                {[0, 1].map((i) => (
                  <span key={i} className="flex-[1_1_120px] rounded-12 border border-dashed border-indigo-300 p-3">
                    <strong className="block text-22 tabular-nums">[__]</strong>
                    <span className="text-12 text-slate-500">[Result metric]</span>
                  </span>
                ))}
              </div>
            </li>
          </ol>
        </article>
      </InnerSection>

      <CtaBand
        headline="Investor-ready books, before you need them."
        sub="Book a free 30-minute call with a FixIT expert who works with SaaS companies every day."
      />
    </div>
  );
}
