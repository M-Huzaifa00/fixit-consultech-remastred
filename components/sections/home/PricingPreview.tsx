import { ArrowRight, Check, Star } from "lucide-react";
import Link from "next/link";
import { everyPlanIncludes, pricingTiers } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import type { PricingTier } from "@/types";

function TierCard({ tier }: { tier: PricingTier }) {
  const featured = !!tier.featured;
  const Icon = tier.icon;
  const sub = featured ? "text-fog-100" : "text-gray-600";

  return (
    <article
      className={cn(
        "lift relative flex h-full flex-col gap-5.5 rounded-26 border p-7",
        featured
          ? "bg-navy-feature border-white/8 text-white shadow-featured split:-mt-4.5 split:px-7.5 split:py-9"
          : "border-gray-200 bg-white text-gray-900 shadow-xs",
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <span
          aria-hidden="true"
          className={cn(
            "inline-flex size-11 items-center justify-center rounded-13",
            featured ? "bg-white/14 text-white" : "bg-sky-50 text-brand",
          )}
        >
          <Icon size={21} strokeWidth={1.7} />
        </span>
        {featured ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-12 font-bold text-brand-700">
            <Star aria-hidden="true" size={12} className="fill-star text-star" strokeWidth={0} />
            Recommended
          </span>
        ) : (
          <span className="rounded-full bg-gray-50 px-3 py-1.5 text-12 font-semibold text-gray-600">{tier.tag}</span>
        )}
      </div>

      <div>
        <h3 className="m-0 font-display text-24 font-semibold tracking-subtle">{tier.name}</h3>
        <p className={cn("m-0 mt-1.5 text-15 leading-150", sub)}>{tier.audience}</p>
      </div>

      <div className={cn("rounded-16 px-4.5 py-4", featured ? "bg-navy/35" : "bg-gray-50")}>
        <div className={cn("text-13", sub)}>Starting at</div>
        <div className="mt-0.5 flex items-baseline gap-1.5">
          <span className="font-display text-44 font-semibold leading-110 tracking-tighter tabular-nums">$—</span>
          <span className={cn("text-16 font-medium", sub)}>/ month</span>
        </div>
        <div className={cn("mt-0.5 text-12", sub)}>[Price to be confirmed by FixIT]</div>
      </div>

      <Link
        href={routes.consultation}
        className={cn(
          "lift inline-flex min-h-13 items-center justify-center gap-2 rounded-12 border-[1.5px] bg-white text-16 font-semibold text-brand-700 no-underline transition-colors hover:bg-sky-50",
          featured ? "border-white shadow-btn-light" : "border-brand",
        )}
      >
        {tier.cta}
        <span className="sr-only"> for the {tier.name} plan</span>
        <ArrowRight aria-hidden="true" size={16} strokeWidth={2} />
      </Link>

      <div className={cn("flex flex-col gap-3 border-t pt-4.5", featured ? "border-white/16" : "border-gray-200")}>
        <div className={cn("text-12 font-bold uppercase tracking-label", sub)}>What’s included</div>
        <ul className="m-0 flex list-none flex-col gap-2.75 p-0">
          {tier.includes.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-15">
              <span
                aria-hidden="true"
                className={cn(
                  "inline-flex size-5.5 flex-none items-center justify-center rounded-full",
                  featured ? "bg-mint/18 text-mint" : "bg-sky-50 text-brand",
                )}
              >
                <Check size={12} strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function PricingPreview() {
  return (
    <section aria-labelledby="pricing-heading" className="relative overflow-hidden bg-white">
      <div aria-hidden="true" className="bg-pricing-glow absolute top-0 left-1/2 h-130 w-275 -translate-x-1/2" />
      <Container className="relative py-section">
        <div className="mx-auto mb-[clamp(2.5rem,5vw,4rem)] flex max-w-175 flex-col items-center gap-4 text-center">
          <span className="rounded-full bg-sky-50 px-3 py-1.25 text-12 font-semibold uppercase tracking-label text-brand-700">Pricing</span>
          <h2
            id="pricing-heading"
            className="m-0 font-display text-section font-semibold leading-106 tracking-tight text-navy text-balance"
          >
            Simple, transparent plans for every stage.
          </h2>
          <p className="m-0 text-17 leading-160 text-gray-600">One monthly plan. No long-term contracts. Change tiers as you grow.</p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-4 split:grid-cols-3 split:gap-5">
          {pricingTiers.map((tier, i) => (
            <Reveal key={tier.name} index={i}>
              <TierCard tier={tier} />
            </Reveal>
          ))}
        </div>

        <div className="mt-[clamp(2rem,4vw,3rem)] flex flex-wrap items-center justify-between gap-x-7 gap-y-4.5 rounded-20 border border-sky-100 bg-sky-50 px-6 py-5">
          <div className="font-display text-17 font-semibold text-navy">Every plan includes</div>
          <ul className="m-0 flex flex-[1_1_520px] list-none flex-wrap gap-x-5.5 gap-y-2.5 p-0 text-14 font-medium text-gray-700">
            {everyPlanIncludes.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <Check aria-hidden="true" size={16} strokeWidth={2.4} className="text-pos" />
                {item}
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2.5">
            <Link
              href={routes.pricing}
              className="inline-flex min-h-11 items-center rounded-10 bg-navy px-4.5 text-15 font-semibold text-white no-underline transition-colors hover:bg-navy-700"
            >
              See full pricing
            </Link>
            <Link
              href={routes.consultation}
              className="inline-flex min-h-11 items-center px-1.5 text-15 font-semibold text-brand-700 no-underline hover:underline"
            >
              Get a custom quote →
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
