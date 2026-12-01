import { Check } from "lucide-react";
import { Fragment } from "react";
import { addOns, featureMatrix, planColumns, pricingFaqs } from "@/data/pricing";
import { InnerIntro, InnerSection, innerCard } from "@/components/sections/inner/InnerSection";
import { PricingPlans } from "@/components/sections/inner/PricingPlans";
import { CtaBand } from "@/components/sections/layout/CtaBand";
import { Container } from "@/components/ui/Container";
import { DisclosureList } from "@/components/ui/Disclosure";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import type { FeatureValue } from "@/data/pricing";

export const metadata = pageMetadata({
  title: "Pricing",
  description:
    "Simple, transparent plans for every stage: Essentials, Growth, CFO Suite and Custom. One team, one monthly plan, no long-term contracts.",
  path: routes.pricing,
});

function FeatureCell({ value }: { value: FeatureValue }) {
  if (value === true) {
    return (
      <>
        <Check aria-hidden="true" size={18} strokeWidth={2.4} className="text-indigo-600" />
        <span className="sr-only">Included</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <span aria-hidden="true" className="text-slate-400">
          —
        </span>
        <span className="sr-only">Not included</span>
      </>
    );
  }
  return <>{value}</>;
}

export default function PricingPage() {
  return (
    <div className="text-ink">
      {/* Hero + plans */}
      <section aria-labelledby="pricing-page-heading" className="border-b border-slate-200 bg-slate-50">
        <Container className="py-[clamp(3rem,7vw,5.5rem)]">
          <div className="mx-auto flex max-w-190 flex-col items-center gap-4.5 text-center">
            <Eyebrow tone="indigo">Pricing</Eyebrow>
            <h1
              id="pricing-page-heading"
              className="m-0 font-display text-page-sm font-semibold leading-105 tracking-tight text-balance"
            >
              Simple, transparent plans for every stage.
            </h1>
            <p className="m-0 text-lead leading-160 text-slate-600">
              One team, one monthly plan. No long-term contracts. Change tiers whenever your needs change.
            </p>
          </div>
          <PricingPlans />
          <p className="m-0 mt-7 text-center text-14 text-slate-500">
            Prices shown are placeholders until FixIT confirms published pricing. Every plan includes a dedicated accountant and
            bank-level security.
          </p>
        </Container>
      </section>

      {/* Comparison */}
      <InnerSection spacing="md" labelledBy="compare-plans-heading">
        <InnerIntro id="compare-plans-heading" eyebrow="Compare plans" title="Every feature, side by side." size="sm" className="mb-9 max-w-170" />
        <div
          role="region"
          aria-labelledby="compare-plans-heading"
          tabIndex={0}
          className="relative overflow-x-auto rounded-20 border border-slate-200"
        >
          <table className="w-full min-w-220 table-fixed border-collapse">
            <caption className="sr-only">Features included in each plan</caption>
            <colgroup>
              <col className="w-[27%]" />
              <col />
              <col />
              <col />
              <col />
            </colgroup>
            <thead>
              <tr className="border-b border-slate-200 bg-white">
                <th scope="col" className="px-6 py-4.5 text-left text-13 font-normal text-slate-500">
                  Feature
                </th>
                {planColumns.map((plan, i) => (
                  <th
                    key={plan}
                    scope="col"
                    className={cn("px-4 py-4.5 text-center font-bold", i === 1 && "bg-indigo-50 text-indigo-950")}
                  >
                    {plan}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {featureMatrix.map((group) => (
                <Fragment key={group.group}>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th
                      scope="colgroup"
                      colSpan={5}
                      className="px-6 py-3.5 text-left text-12 font-bold uppercase tracking-caps text-indigo-700"
                    >
                      {group.group}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.label} className="border-b border-slate-100 last:border-b-0">
                      <th scope="row" className="px-6 py-3.5 text-left text-15 font-normal text-ink">
                        {row.label}
                      </th>
                      {row.values.map((value, i) => (
                        <td key={i} className={cn("px-4 py-3.5 text-center text-14 text-slate-700", i === 1 && "bg-indigo-25")}>
                          <span className="inline-flex items-center justify-center">
                            <FeatureCell value={value} />
                          </span>
                        </td>
                      ))}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </InnerSection>

      {/* Add-ons */}
      <InnerSection alt spacing="md" labelledBy="addons-heading">
        <div className="mb-9 flex flex-wrap items-end justify-between gap-5">
          <InnerIntro id="addons-heading" eyebrow="Add-ons" title="Add exactly what you need." size="sm" className="max-w-160" />
          <p className="m-0 max-w-95 text-16 leading-160 text-slate-600">Available on any plan, billed only when you use them.</p>
        </div>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-5 p-0">
          {addOns.map((addOn) => (
            <li key={addOn.title} className={cn(innerCard, "flex flex-col gap-2.5")}>
              <IconTile icon={addOn.icon} tone="indigo" strokeWidth={1.5} />
              <h3 className="m-0 font-display text-18 font-semibold leading-125">{addOn.title}</h3>
              <p className="m-0 text-15 leading-160 text-slate-600">{addOn.body}</p>
              <span className="mt-auto text-15 font-semibold tabular-nums">
                From $[___]{addOn.recurring ? "/mo" : ""}
              </span>
            </li>
          ))}
        </ul>
      </InnerSection>

      {/* FAQ */}
      <InnerSection spacing="md" labelledBy="pricing-faq-heading">
        <div className="mx-auto max-w-205">
          <InnerIntro
            id="pricing-faq-heading"
            eyebrow="Pricing FAQ"
            title="Good questions to ask before you buy."
            size="sm"
            className="mb-8 text-center"
          />
          <DisclosureList items={pricingFaqs} bordered />
        </div>
      </InnerSection>

      <CtaBand headline="Get a price built for your business." sub="A free 30-minute call, a tailored plan, and no obligation." />
    </div>
  );
}
