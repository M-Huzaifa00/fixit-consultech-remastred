import { ChartLine, Check, FileText, Plug } from "lucide-react";
import Link from "next/link";
import { audiencesShort, bookkeepingFaqs, closeTasks, deliverables, included, processSteps } from "@/data/bookkeeping";
import { InnerIntro, InnerSection, innerBody, innerCard, innerH3, innerLead } from "@/components/sections/inner/InnerSection";
import { ReportTabs } from "@/components/sections/inner/ReportTabs";
import { CtaBand } from "@/components/sections/layout/CtaBand";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { TickList } from "@/components/ui/CheckList";
import { Chip, type ChipTone } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { DisclosureList } from "@/components/ui/Disclosure";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconTile } from "@/components/ui/IconTile";
import { Stars } from "@/components/ui/Stars";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

export const metadata = pageMetadata({
  title: "Bookkeeping & Reporting",
  description:
    "Monthly categorization, reconciliation and financial statements, run by a dedicated accountant on QuickBooks, Xero or NetSuite. Close your books in days, not weeks.",
  path: routes.bookkeeping,
});

const grid = "m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,270px),1fr))] gap-5 p-0";

const taskStyle: Record<(typeof closeTasks)[number]["status"], { chip: ChipTone; label: string; dot: string; text: string }> = {
  done: { chip: "ok", label: "Done", dot: "border-0 bg-emerald-500", text: "text-slate-700" },
  review: { chip: "amber", label: "In review", dot: "border-2 border-star bg-white", text: "text-ink" },
  next: { chip: "indigo", label: "Up next", dot: "border-2 border-slate-300 bg-white", text: "text-slate-500" },
};

const related = [
  { title: "CFO & Advisory", body: "Plan with confidence: forecasts, budgets and board prep.", icon: ChartLine },
  { title: "Tax Preparation & Filing", body: "Federal, state and local compliance, on time.", icon: FileText },
  { title: "Systems & Cloud Setup", body: "QuickBooks, Xero and NetSuite, set up right.", icon: Plug },
];

function CloseCard() {
  const done = closeTasks.filter((t) => t.status === "done").length;
  return (
    <div className={cn(innerCard, "rounded-22 shadow-panel")}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-13 text-slate-500">Month-end close</div>
          <div className="font-display text-20 font-semibold">November 2026</div>
        </div>
        <Chip tone="indigo">Day 7 of 10</Chip>
      </div>
      <div className="mt-4.5 mb-2 flex justify-between text-13">
        <span className="font-semibold">
          {done} of {closeTasks.length} tasks done
        </span>
        <span className="tabular-nums text-slate-500">78%</span>
      </div>
      <div
        role="progressbar"
        aria-label="Month-end close progress"
        aria-valuenow={78}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-1.5 overflow-hidden rounded-full bg-indigo-50"
      >
        <div className="h-full w-[78%] bg-indigo-600" />
      </div>
      <ul className="m-0 mt-4 flex list-none flex-col p-0">
        {closeTasks.map((task) => {
          const s = taskStyle[task.status];
          return (
            <li key={task.name} className="flex min-h-10 items-center gap-3 border-t border-slate-100 text-14">
              <span
                aria-hidden="true"
                className={cn("box-border inline-flex size-5 flex-none items-center justify-center rounded-full text-white", s.dot)}
              >
                <Check size={11} strokeWidth={3.2} />
              </span>
              <span className={cn("flex-1", s.text)}>{task.name}</span>
              <Chip tone={s.chip}>{s.label}</Chip>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function BookkeepingPage() {
  return (
    <div className="text-ink">
      {/* Hero */}
      <section aria-labelledby="bk-heading" className="border-b border-slate-200 bg-slate-50">
        <Container className="pt-[clamp(2rem,5vw,3.5rem)] pb-[clamp(3.5rem,8vw,6.5rem)]">
          <Breadcrumb
            className="mb-7"
            items={[
              { label: "Home", href: routes.home },
              { label: "Services", href: routes.services },
            ]}
            current="Bookkeeping & Reporting"
          />
          <div className="flex flex-wrap items-center gap-[clamp(2rem,5vw,4.5rem)]">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5.5">
              <Eyebrow tone="indigo">Bookkeeping &amp; Reporting</Eyebrow>
              <h1 id="bk-heading" className="m-0 font-display text-page font-semibold leading-105 tracking-tight text-balance">
                Close your books in days, not weeks.
              </h1>
              <p className={innerLead}>
                Monthly categorization, reconciliation and financial statements, run by a dedicated accountant on QuickBooks, Xero or
                NetSuite.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={routes.consultation} variant="indigo">
                  Book a free consultation
                </ButtonLink>
                <ButtonLink href={routes.pricing} variant="secondary">
                  See pricing
                </ButtonLink>
              </div>
              <p className="m-0 text-14 text-slate-500">No long-term contracts · Clean-ups included in onboarding</p>
            </div>
            <div className="min-w-0 flex-[1_1_440px]">
              <CloseCard />
            </div>
          </div>
        </Container>
      </section>

      {/* Included */}
      <InnerSection labelledBy="included-heading">
        <InnerIntro id="included-heading" eyebrow="What’s included" title="Everything a clean close needs." />
        <ul className={grid}>
          {included.map((item) => (
            <li key={item.title} className={cn(innerCard, "flex flex-col gap-3.5")}>
              <IconTile icon={item.icon} tone="indigo" strokeWidth={1.5} />
              <h3 className={innerH3}>{item.title}</h3>
              <p className={innerBody}>{item.body}</p>
            </li>
          ))}
        </ul>
      </InnerSection>

      {/* Process */}
      <InnerSection alt labelledBy="process-heading">
        <InnerIntro id="process-heading" eyebrow="Process" title="From messy to monthly, in four steps." />
        <ol className={grid}>
          {processSteps.map((step) => (
            <li key={step.number} className={cn(innerCard, "flex flex-col gap-3")}>
              <span className="font-display text-14 font-semibold tabular-nums text-indigo-700">{step.number}</span>
              <h3 className={innerH3}>{step.title}</h3>
              <p className={innerBody}>{step.body}</p>
            </li>
          ))}
        </ol>
      </InnerSection>

      {/* Deliverables */}
      <InnerSection labelledBy="deliverables-heading">
        <div className="flex flex-wrap items-start gap-[clamp(2rem,5vw,4.5rem)]">
          <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-4.5">
            <InnerIntro id="deliverables-heading" eyebrow="Deliverables" title="A reporting pack you’ll actually read." className="" />
            <p className={innerLead}>Delivered every month, with plain-English notes on what changed and why.</p>
            <TickList items={deliverables} />
          </div>
          <div className="min-w-0 flex-[1_1_560px]">
            <ReportTabs />
          </div>
        </div>
      </InnerSection>

      {/* Who it's for */}
      <InnerSection alt labelledBy="for-heading">
        <InnerIntro id="for-heading" eyebrow="Who it’s for" title="Built for teams that have outgrown spreadsheets." className="mb-10 max-w-170" />
        <ul className={grid}>
          {audiencesShort.map((a) => (
            <li key={a.title} className={innerCard}>
              <h3 className={innerH3}>{a.title}</h3>
              <p className={cn(innerBody, "mt-2")}>{a.body}</p>
              <Link
                href={routes.saas}
                className="mt-2 inline-flex min-h-11 items-center font-semibold text-indigo-700 no-underline hover:underline"
              >
                {a.cta}
              </Link>
            </li>
          ))}
        </ul>
      </InnerSection>

      {/* Testimonial */}
      <InnerSection labelledBy="bk-quote">
        <figure className="mx-auto flex max-w-220 flex-col items-center gap-6 text-center">
          <h2 id="bk-quote" className="sr-only">
            Client testimonial
          </h2>
          <Stars className="tracking-stars-lg" />
          <blockquote className="m-0 font-display text-quote font-medium leading-135 tracking-subtle text-ink">
            “[Approved quote from Kristoff Albanese on the NetSuite implementation and financial clean-up.]”
          </blockquote>
          <figcaption className="flex items-center gap-3 text-left">
            <span
              aria-hidden="true"
              className="inline-flex size-12 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-800"
            >
              KA
            </span>
            <span>
              <strong className="block">Kristoff Albanese</strong>
              <span className="text-14 text-slate-500">Director of Operations, GraduationSource</span>
            </span>
          </figcaption>
        </figure>
      </InnerSection>

      {/* Related services */}
      <InnerSection alt labelledBy="related-heading">
        <InnerIntro id="related-heading" eyebrow="Related services" title="Add more as you grow." className="mb-9" />
        <ul className={grid}>
          {related.map((service) => (
            <li key={service.title}>
              <Link
                href={routes.bookkeeping}
                className={cn(innerCard, "flex h-full flex-col gap-3 text-inherit no-underline transition-shadow hover:shadow-hover")}
              >
                <IconTile icon={service.icon} tone="indigo" strokeWidth={1.5} />
                <h3 className={innerH3}>{service.title}</h3>
                <p className={innerBody}>{service.body}</p>
                <span className="inline-flex min-h-11 items-center font-semibold text-indigo-700">Learn more →</span>
              </Link>
            </li>
          ))}
        </ul>
      </InnerSection>

      {/* FAQ */}
      <InnerSection labelledBy="bk-faq-heading">
        <div className="flex flex-wrap items-start gap-[clamp(2rem,5vw,4.5rem)]">
          <div className="min-w-0 flex-[1_1_320px]">
            <InnerIntro id="bk-faq-heading" eyebrow="FAQ" title="Bookkeeping questions." className="">
              <p className={cn(innerBody, "mt-3.5")}>
                Something else?{" "}
                <Link href={routes.consultation} className="font-semibold text-indigo-700 hover:text-indigo-800">
                  Ask on a free call
                </Link>
                .
              </p>
            </InnerIntro>
          </div>
          <DisclosureList items={bookkeepingFaqs} className="min-w-0 flex-[1_1_620px]" />
        </div>
      </InnerSection>

      <CtaBand
        headline="Ready for books you can trust?"
        sub="Book a free 30-minute consultation. We’ll review where your books stand today."
      />
    </div>
  );
}
