import Link from "next/link";
import type { ReactNode } from "react";
import { relatedReading, seriesAChecklist, seriesAToc } from "@/data/blog";
import { ArticleToc } from "@/components/sections/inner/ArticleToc";
import { ShareButtons } from "@/components/sections/inner/ShareButtons";
import { CtaBand } from "@/components/sections/layout/CtaBand";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

const title = "Preparing your books for Series A";
const description =
  "What investors check in diligence, what usually goes wrong, and an eight-point checklist to fix it before the term sheet arrives.";

export const metadata = pageMetadata({ title, description, path: routes.seriesA });

const tag = "inline-flex items-center rounded-full bg-indigo-50 px-2.25 py-0.75 text-12 font-semibold text-indigo-800";

function H2({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className="mt-14 mb-4 scroll-mt-6 font-display text-30 font-semibold leading-120 tracking-heading text-ink">
      {children}
    </h2>
  );
}

const p = "m-0 mb-5";

export default function SeriesAArticlePage() {
  return (
    <div className="text-ink">
      <article>
        <header className="border-b border-slate-200 bg-slate-50">
          <Container size="article" className="pt-[clamp(2.5rem,6vw,4.5rem)] pb-[clamp(2.5rem,6vw,4rem)]">
            <Breadcrumb
              className="mb-6"
              items={[
                { label: "Home", href: routes.home },
                { label: "Resources", href: routes.resources },
              ]}
              current="Guides"
            />
            <div className="mb-4.5 flex items-center gap-2.5">
              <span className={tag}>Guide</span>
              <span className="text-13 text-slate-500">9 min read · Updated [Date]</span>
            </div>
            <h1 className="m-0 font-display text-article font-semibold leading-108 tracking-tight">{title}</h1>
            <p className="m-0 mt-4.5 text-article-lead leading-155 text-slate-600">{description}</p>
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-800"
                >
                  —
                </span>
                <span>
                  <strong className="block text-15">[Author name]</strong>
                  <span className="text-13 text-slate-500">[Title], FixIT Consul-Tech</span>
                </span>
              </div>
              <ShareButtons path={routes.seriesA} title={title} />
            </div>
          </Container>
        </header>

        <Container className="pt-14 pb-24">
          <div className="flex flex-wrap items-start justify-center gap-14">
            <ArticleToc items={seriesAToc} />

            <div className="min-w-0 max-w-175 flex-[1_1_640px] text-18 leading-175 text-slate-700">
              <p className={p}>
                Most Series A diligence processes don’t fail on the pitch. They stall in the data room, when an investor’s finance team
                opens your books and starts asking questions you can’t answer quickly. The good news: almost every issue they find is
                fixable, if you fix it early.
              </p>

              <H2 id="what">What investors actually check</H2>
              <p className={p}>
                Expect a request for at least two to three years of monthly financial statements, plus the detail behind them. Investors
                want to see that your numbers are <strong className="text-ink">consistent</strong>,{" "}
                <strong className="text-ink">accrual-based</strong> and <strong className="text-ink">tied to source data</strong> like
                bank statements, billing systems and payroll.
              </p>
              <ul className="m-0 mb-6 list-disc pl-6 [&>li]:mb-2.5">
                <li>Monthly P&amp;L, balance sheet and cash flow statement</li>
                <li>Revenue by customer, and how it’s recognized</li>
                <li>Burn, runway and headcount history</li>
                <li>Cap table and any convertible instruments</li>
              </ul>

              <div className="my-7 flex gap-3.5 rounded-16 border border-slate-200 bg-slate-50 p-5 text-16 leading-160">
                <span className={cn(tag, "flex-none self-start")}>Tip</span>
                <span>
                  If your metrics deck and your financial statements disagree, investors will trust neither. Reconcile them before you
                  share either.
                </span>
              </div>

              <H2 id="wrong">Where books usually go wrong</H2>
              <p className={p}>
                The same problems show up again and again. Cash-basis revenue that jumps every time an annual contract is billed.
                Personal and business expenses mixed in the same card. Payroll booked as one lump sum. Bank accounts that haven’t been
                reconciled in months.
              </p>
              <p className={p}>
                None of these are unusual for an early-stage company. They just need to be cleaned up before someone outside the
                company looks.
              </p>

              <aside
                aria-label="Book a consultation"
                className="my-9 flex flex-wrap items-center justify-between gap-4 rounded-18 border border-indigo-200 bg-indigo-50 p-6"
              >
                <div className="flex-[1_1_280px]">
                  <div className="font-display text-20 font-semibold leading-130 text-indigo-950">Not sure where your books stand?</div>
                  <div className="mt-1 text-15 leading-150 text-indigo-800">
                    A FixIT expert will review them with you on a free 30-minute call.
                  </div>
                </div>
                <ButtonLink href={routes.consultation} variant="indigo" size="md">
                  Book a free consultation
                </ButtonLink>
              </aside>

              <H2 id="checklist">The eight-point readiness checklist</H2>
              <ul className="m-0 mb-6 list-none p-0">
                {seriesAChecklist.map((item) => (
                  <li key={item} className="flex gap-3 border-b border-slate-100 py-3">
                    <span
                      aria-hidden="true"
                      className="mt-1.75 mr-2 ml-1.5 h-2.75 w-1.5 flex-none rotate-45 border-r-2 border-b-2 border-indigo-600"
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <H2 id="timeline">How long it takes</H2>
              <p className={p}>
                For most startups, a clean-up takes a few weeks to a few months depending on how far behind the books are and how many
                accounts are involved. Start at least a quarter before you plan to raise.
              </p>

              <H2 id="next">What to do next</H2>
              <p className={p}>
                Pick one person to own the process, set a target date, and work through the checklist in order. If you’d rather hand it
                off, a finance partner can run the clean-up and keep your books investor-ready every month after.
              </p>

              <div className="mt-14 flex items-start gap-4.5 rounded-18 border border-slate-200 p-6 text-15 leading-160">
                <span
                  aria-hidden="true"
                  className="inline-flex size-16 flex-none items-center justify-center rounded-full bg-indigo-100 text-18 font-bold text-indigo-800"
                >
                  —
                </span>
                <div>
                  <div className="text-12 font-semibold uppercase tracking-caps text-slate-500">Written by</div>
                  <strong className="mt-1 block text-17 text-ink">[Author name]</strong>
                  <span className="font-medium text-indigo-700">[Title, credentials]</span>
                  <p className="m-0 mt-2 text-slate-600">[Two-line author bio: focus areas and years of experience.]</p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </article>

      <section aria-labelledby="related-heading" className="border-t border-slate-200 bg-slate-50">
        <Container className="py-[clamp(3.5rem,8vw,6rem)]">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 id="related-heading" className="m-0 font-display text-h2-case font-semibold">
              Related reading
            </h2>
            <Link href={routes.resources} className="inline-flex min-h-11 items-center font-semibold text-indigo-700 no-underline hover:underline">
              All resources →
            </Link>
          </div>
          <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-6 p-0">
            {relatedReading.map((post) => (
              <li key={post.title}>
                <Link
                  href={routes.seriesA}
                  className="flex h-full flex-col overflow-hidden rounded-20 border border-slate-200 bg-white text-inherit no-underline transition-shadow hover:shadow-hover"
                >
                  <div aria-hidden="true" className={cn("h-37.5", post.cover)} />
                  <div className="flex flex-col gap-2 p-5">
                    <span className="text-13 text-slate-500">{post.meta}</span>
                    <h3 className="m-0 font-display text-19 font-semibold leading-130">{post.title}</h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </div>
  );
}
