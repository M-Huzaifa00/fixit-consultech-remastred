"use client";

import { useEffect, useRef, useState } from "react";
import { howSteps } from "@/data/home";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const total = howSteps.length;

/**
 * Four onboarding steps. When the list scrolls into view the steps complete
 * one by one; hovering or focusing a step jumps straight to it.
 */
export function HowItWorks() {
  const listRef = useRef<HTMLOListElement>(null);
  const userTookOver = useRef(false);
  const [active, setActive] = useState(1);
  const reduceMotion = usePrefersReducedMotion();
  const current = reduceMotion ? total : active;

  useEffect(() => {
    if (reduceMotion || !listRef.current || !("IntersectionObserver" in window)) return;
    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting) return;
        observer.disconnect();
        timer = window.setInterval(() => {
          setActive((step) => {
            if (step >= total || userTookOver.current) {
              window.clearInterval(timer);
              return step;
            }
            return step + 1;
          });
        }, 650);
      },
      { threshold: 0.4 },
    );
    observer.observe(listRef.current);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
    };
  }, [reduceMotion]);

  const select = (step: number) => {
    userTookOver.current = true;
    setActive(step);
  };

  const progress = `${Math.round(((current - 1) / (total - 1)) * 100)}%`;

  return (
    <section id="how" aria-labelledby="how-heading" className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="bg-how-grid absolute inset-0" />
      <Container className="relative py-section">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <div className="flex max-w-170 flex-col gap-4">
            <Eyebrow as="div" tone="sky">
              02 · How it works
            </Eyebrow>
            <h2 id="how-heading" className="m-0 font-display text-section font-semibold leading-106 tracking-tight text-white">
              Up and running in weeks, not months.
            </h2>
          </div>
          <p className="m-0 max-w-95 text-17 leading-160 text-fog">Four steps from first call to a finance function that runs itself.</p>
        </div>

        <div className="relative">
          {/* Progress rail: horizontal on wide screens, vertical when stacked */}
          <div aria-hidden="true" className="absolute top-6.25 left-6.5 right-[calc(25%-2.75rem)] hidden h-0.5 bg-white/14 split:block">
            <div className="h-full bg-brand transition-[width] duration-600 ease-out" style={{ width: progress }} />
          </div>
          <div aria-hidden="true" className="absolute top-6.5 bottom-15 left-6.25 w-0.5 bg-white/14 split:hidden">
            <div className="w-full bg-brand transition-[height] duration-600 ease-out" style={{ height: progress }} />
          </div>

          <ol ref={listRef} className="relative m-0 grid list-none grid-cols-1 gap-5 p-0 split:grid-cols-4 split:gap-6">
            {howSteps.map((step, i) => {
              const number = i + 1;
              const done = number <= current;
              const isCurrent = number === current;
              return (
                <li
                  key={step.number}
                  onMouseEnter={() => select(number)}
                  className="flex flex-row gap-5 split:flex-col"
                  aria-current={isCurrent ? "step" : undefined}
                >
                  <span
                    className={cn(
                      "box-border inline-flex size-13 flex-none items-center justify-center rounded-full border-[1.5px] font-display text-17 font-semibold tabular-nums shadow-ring-navy transition-colors duration-400",
                      done ? "border-brand bg-brand text-white" : "border-white/30 bg-navy text-fog",
                    )}
                  >
                    <span className="sr-only">Step </span>
                    {step.number}
                  </span>
                  <div
                    className={cn(
                      "flex-1 rounded-18 border p-5 transition-[translate,background-color,border-color] duration-350",
                      isCurrent ? "border-sky-400/50 bg-white/7 split:-translate-y-1.5" : "border-white/8 bg-white/2",
                    )}
                  >
                    <h3 className="m-0 font-display text-21 font-semibold text-white">{step.title}</h3>
                    <p className="m-0 mt-2 text-15 leading-160 text-fog">{step.body}</p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
          <ButtonLink href={routes.consultation} size="lg" className="lift">
            Start with step 1
          </ButtonLink>
          <span className="text-15 text-fog">Free, 30 minutes, no obligation.</span>
        </div>
      </Container>
    </section>
  );
}
