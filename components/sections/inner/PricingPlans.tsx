"use client";

import { useState } from "react";
import { plans } from "@/data/pricing";
import { ButtonLink } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

/** Billing-period toggle plus the four plan cards. */
export function PricingPlans() {
  const [annual, setAnnual] = useState(false);

  const toggleClass = (on: boolean) =>
    cn(
      "inline-flex min-h-11 items-center gap-2 rounded-full border-none font-semibold transition-colors",
      on ? "bg-ink text-white" : "bg-transparent text-slate-700 hover:text-ink",
    );

  return (
    <>
      <div className="flex justify-center">
        <div role="group" aria-label="Billing period" className="mt-2 inline-flex rounded-full border border-slate-200 bg-white p-1">
          <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)} className={cn(toggleClass(!annual), "px-5")}>
            Monthly
          </button>
          <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)} className={cn(toggleClass(annual), "pr-4 pl-5")}>
            Annual
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-12",
                annual ? "bg-indigo-600 text-white" : "bg-emerald-50 text-emerald-700",
              )}
            >
              Save [__]%
            </span>
          </button>
        </div>
      </div>

      <ul className="m-0 mt-12 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] items-stretch gap-4 p-0">
        {plans.map((plan) => {
          const dark = !!plan.custom;
          const sub = dark ? "text-slate-300" : "text-slate-600";
          return (
            <li
              key={plan.name}
              className={cn(
                "relative flex flex-col gap-4.5 rounded-20 px-6 py-7",
                dark ? "border border-ink-800 bg-ink-800 text-white" : "bg-white text-ink",
                plan.recommended ? "border-2 border-indigo-600 shadow-recommended" : !dark && "border border-slate-200",
              )}
            >
              {plan.recommended && (
                <span className="absolute -top-3 left-6 rounded-full bg-indigo-600 px-2.5 py-1 text-12 font-semibold text-white">
                  Recommended
                </span>
              )}
              <div>
                <h2 className="m-0 font-display text-21 font-semibold leading-125">{plan.name}</h2>
                <p className={cn("m-0 mt-1.5 text-15 leading-150", sub)}>{plan.audience}</p>
              </div>
              <div>
                <span className={cn("text-13", sub)}>{plan.custom ? "Tailored to you" : "Starting at"}</span>
                <div className="font-display text-38 font-semibold tracking-snug tabular-nums">
                  {plan.custom ? "Let’s talk" : "$[___]"}
                  {!plan.custom && <span className={cn("text-15 font-medium", sub)}>/mo</span>}
                </div>
                <span aria-live="polite" className={cn("text-13", sub)}>
                  {plan.custom ? "Quote after your consultation" : annual ? "Billed annually" : "Billed monthly"}
                </span>
              </div>
              <ButtonLink
                href={routes.consultation}
                size="md"
                variant={plan.recommended ? "indigo" : dark ? "secondary" : "ink"}
              >
                {plan.custom ? "Get a custom quote" : "Book a free consultation"}
                <span className="sr-only"> for the {plan.name} plan</span>
              </ButtonLink>
              <ul className={cn("m-0 flex list-none flex-col gap-2.5 border-t p-0 pt-4.5", dark ? "border-white/12" : "border-slate-200")}>
                {plan.includes.map((item) => (
                  <li key={item} className={cn("flex gap-2.5 text-15 leading-145", dark ? "text-slate-200" : "text-slate-700")}>
                    <span
                      aria-hidden="true"
                      className={cn(
                        "mx-1.25 mt-0.75 h-2.5 w-1.25 flex-none rotate-45 border-r-2 border-b-2",
                        dark ? "border-indigo-300" : "border-indigo-600",
                      )}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </>
  );
}
