"use client";

import { useEffect, useRef, type ReactNode } from "react";

type HeroMotionProps = {
  children: ReactNode;
  className?: string;
  "aria-labelledby"?: string;
};

/** Timings and easings copied 1:1 from the design's startMotion(). */
const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
const START_DELAY = 80; // design starts motion 80ms after mount
const COUNT_DELAY = 500; // KPI count-up starts 500ms after motion start…
const COUNT_DURATION = 1500; // …and runs for 1.5s with a cubic ease-out
const CLOSE_FIRST = 1800; // first month-end task ticks at 1.2s + 600ms
const CLOSE_STEP = 600;

function formatCount(value: number, format: string) {
  return format === "m2" ? `${value.toFixed(2)}M` : `${value.toFixed(1)}K`;
}

/** Updates a text node in place (keeps the node React hydrated). */
function setText(el: Element, text: string) {
  if (el.firstChild) el.firstChild.nodeValue = text;
  else el.textContent = text;
}

/**
 * Plays the hero entrance with the Web Animations API, exactly as the design
 * canvas does: it waits until the page is interactive (+80ms) so the browser's
 * main thread is free, instead of starting CSS animations during page load.
 *
 * Until it starts, `data-motion="pending"` keeps the animated elements in their
 * first frame (see globals.css), so there is no flash of the final state.
 */
export function HeroMotion({ children, className, ...rest }: HeroMotionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || typeof root.animate !== "function") {
      root.dataset.motion = "off";
      return;
    }

    const animations: Animation[] = [];
    const timers: number[] = [];
    let frame = 0;
    let raf = 0;

    const start = () => {
      // On a very slow load the CSS safety net may already be revealing the hero;
      // replaying the entrance then would flash, so just show the final state.
      const probe = root.querySelector("[data-hero-in]");
      if (probe && getComputedStyle(probe).opacity !== "0") {
        root.dataset.motion = "on";
        return;
      }

      const css = getComputedStyle(root);
      const token = (name: string) => css.getPropertyValue(name).trim();
      const q = <T extends Element>(selector: string) => Array.from(root.querySelectorAll<T>(selector));

      // Staggered entrance. `transform` (rather than the `translate` property) is
      // guaranteed to run on the GPU compositor in every browser.
      q<HTMLElement>("[data-hero-in]").forEach((el, i) => {
        el.animate([{ opacity: 0, transform: "translate3d(0, 18px, 0)" }, { opacity: 1, transform: "translate3d(0, 0, 0)" }], {
          duration: 700,
          delay: 60 + i * 90,
          easing: EASE,
          fill: "backwards",
        });
      });

      // Headline underline and chart line draw in.
      q<SVGPathElement>("[data-draw]").forEach((el, i) => {
        el.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
          duration: 1300,
          delay: 550 + i * 220,
          easing: "ease-in-out",
          fill: "backwards",
        });
      });

      q<SVGElement>("[data-fade]").forEach((el) => {
        el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: 1300, fill: "backwards" });
      });

      q<SVGCircleElement>("[data-ring]").forEach((el) => {
        el.animate([{ strokeDasharray: "0 100" }, { strokeDasharray: "75 100" }], {
          duration: 1400,
          delay: 1300,
          easing: EASE,
          fill: "backwards",
        });
      });

      // Floating cards pop in, then drift gently forever. The pop-in always ends
      // before the drift begins (e.g. card 3: 2010ms vs 2250ms), so both can use
      // `transform` on the card's permanent GPU layer (see .float-layer).
      q<HTMLElement>("[data-float]").forEach((el) => {
        const k = Number(el.dataset.float) || 1;
        el.animate(
          [
            { opacity: 0, transform: "translate3d(0, 16px, 0) scale(0.97)" },
            { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" },
          ],
          { duration: 650, delay: 700 + k * 220, easing: EASE, fill: "backwards" },
        );
        animations.push(
          el.animate([{ transform: "translate3d(0, 0, 0)" }, { transform: "translate3d(0, -8px, 0)" }], {
            duration: 2600 + k * 500,
            delay: 1500 + k * 250,
            direction: "alternate",
            iterations: Infinity,
            easing: "ease-in-out",
          }),
        );
      });

      // Month-end close: tasks tick off one by one.
      const unchecked = { backgroundColor: token("--color-white"), borderColor: token("--color-gray-300") };
      const checked = { backgroundColor: token("--color-pos"), borderColor: token("--color-pos") };
      q<HTMLElement>("[data-tick]").forEach((el, i) => {
        const at = CLOSE_FIRST + i * CLOSE_STEP;
        el.querySelector("[data-tick-dot]")?.animate([unchecked, checked], { duration: 350, delay: at, easing: "ease", fill: "backwards" });
        el.animate([{ color: token("--color-gray-500") }, { color: token("--color-gray-700") }], { duration: at, easing: "step-end" });
      });
      q("[data-close-count]").forEach((el) => {
        const total = Number((el as HTMLElement).dataset.closeCount) || 4;
        setText(el, `0/${total}`);
        for (let n = 1; n <= total; n++) {
          timers.push(window.setTimeout(() => setText(el, `${n}/${total}`), CLOSE_FIRST + (n - 1) * CLOSE_STEP));
        }
      });

      // KPI count-up.
      const counters = q<HTMLElement>("[data-count]").map((el) => ({
        el,
        to: Number(el.dataset.count),
        format: el.dataset.format ?? "k1",
        prefix: el.dataset.prefix ?? "",
      }));
      counters.forEach((c) => setText(c.el, `${c.prefix}${formatCount(0, c.format)}`));
      const t0 = performance.now() + COUNT_DELAY;
      const tick = (now: number) => {
        const k = Math.max(0, Math.min(1, (now - t0) / COUNT_DURATION));
        const eased = 1 - Math.pow(1 - k, 3);
        counters.forEach((c) => setText(c.el, `${c.prefix}${formatCount(c.to * eased, c.format)}`));
        if (k < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);

      // Animations now hold the first frame, so the CSS gate can lift without a flash.
      root.dataset.motion = "on";
    };

    const timer = window.setTimeout(() => {
      frame = requestAnimationFrame(start);
    }, START_DELAY);

    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      cancelAnimationFrame(raf);
      timers.forEach((t) => window.clearTimeout(t));
      animations.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <section ref={ref} data-motion="pending" className={className} {...rest}>
      {children}
    </section>
  );
}
