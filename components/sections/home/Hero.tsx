import { ArrowRight, Check, Star } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { hero, heroDashboard } from "@/data/home";
import { LogoMark } from "@/components/ui/LogoMark";
import { cn } from "@/lib/cn";
import { HeroDashboard } from "./HeroDashboard";
import { HeroVideoButton } from "./HeroVideoButton";

/** Staggered entrance: 60ms + 90ms per element, as in the design. */
const stagger = (i: number): CSSProperties => ({ animationDelay: `${60 + i * 90}ms` });
const float = (k: number) => ({ "--k": k }) as CSSProperties;

export function Hero() {
  const [lead, emphasis] = hero.headline;

  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="bg-hero-glow absolute inset-0" />
      <div aria-hidden="true" className="bg-hero-grid absolute inset-0" />

      <div className="relative mx-auto box-border flex max-w-wide flex-wrap items-center gap-[clamp(2.5rem,5vw,4rem)] px-5 pt-10 pb-14 md:px-gutter md:pt-[clamp(3.5rem,6vw,5.5rem)] md:pb-0">
        {/* Copy */}
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6.5 md:pb-18">
          <a
            href="#reviews"
            className="animate-hero-in box-border inline-flex min-h-8.5 items-center gap-2.5 self-start rounded-full border border-white/16 bg-white/7 py-1.5 pl-2 pr-3.5 text-13 font-medium text-fog-100 no-underline transition-colors hover:bg-white/12"
            style={stagger(0)}
          >
            <span aria-hidden="true" className="inline-flex items-center gap-0.5 rounded-full bg-star/16 px-2 py-0.75 text-star-300">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={12} fill="currentColor" strokeWidth={0} />
              ))}
            </span>
            <span>{hero.rating}</span>
            <ArrowRight aria-hidden="true" size={14} strokeWidth={2} className="text-sky-400" />
          </a>

          <h1
            id="hero-heading"
            className="animate-hero-in m-0 font-display text-hero font-semibold leading-102 tracking-hero text-white text-balance"
            style={stagger(1)}
          >
            {lead}
            <span className="relative inline-block whitespace-nowrap text-sky-400">
              {emphasis}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 16"
                preserveAspectRatio="none"
                className="absolute inset-x-0 -bottom-2.5 h-3.5 w-full"
              >
                <path
                  className="draw-path animate-draw stroke-brand [animation-delay:550ms]"
                  pathLength={1}
                  d="M4 11 C 70 3, 150 3, 296 8"
                  fill="none"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="animate-hero-in m-0 max-w-135 text-lead leading-160 text-fog" style={stagger(2)}>
            {hero.body}
          </p>

          <div className="animate-hero-in flex flex-wrap gap-3" style={stagger(3)}>
            <Link
              href={hero.primaryCta.href}
              className="lift inline-flex min-h-13.5 grow basis-full items-center justify-center gap-2 rounded-12 bg-brand px-6.5 text-16 font-semibold text-white no-underline shadow-hero-cta transition-colors hover:bg-brand-700 md:grow-0 md:basis-auto"
            >
              {hero.primaryCta.label}
              <ArrowRight aria-hidden="true" size={18} strokeWidth={1.75} />
            </Link>
            <HeroVideoButton label={hero.videoCta} />
          </div>

          <div className="animate-hero-in flex flex-wrap items-center gap-x-5.5 gap-y-3.5 pt-1.5" style={stagger(4)}>
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="flex">
                {hero.avatars.map((avatar, i) => (
                  <span
                    key={avatar.label}
                    className={cn(
                      "inline-flex size-8.5 items-center justify-center rounded-full border-2 border-navy text-11 font-bold text-navy",
                      avatar.tone,
                      i > 0 && "-ml-2.5",
                    )}
                  >
                    {avatar.label}
                  </span>
                ))}
                <span className="-ml-2.5 inline-flex size-8.5 items-center justify-center rounded-full border-2 border-navy bg-brand text-11 font-bold text-white">
                  250+
                </span>
              </span>
              <span className="text-14 leading-135 text-fog">
                <strong className="font-semibold text-white">{hero.trustTitle}</strong>
                <br />
                {hero.trustBody}
              </span>
            </div>
            <ul className="m-0 flex list-none flex-wrap gap-x-4.5 gap-y-2 p-0 text-14 text-fog">
              {hero.promises.map((promise) => (
                <li key={promise} className="inline-flex items-center gap-1.5">
                  <Check aria-hidden="true" size={16} strokeWidth={2.4} className="text-mint" />
                  <span>{promise}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Product composition */}
        <div className="relative min-w-0 flex-[1.2_1_560px] pt-16 pb-18 md:pt-14 md:pb-0 md:pl-6">
          <HeroDashboard style={stagger(5)} />

          {/* Floating: your FixIT team */}
          <div
            className="float-card absolute top-0 left-2 flex w-[calc(100%-1rem)] gap-3 rounded-16 bg-white p-3 text-gray-900 shadow-float md:w-75 hero:-left-9"
            style={float(1)}
          >
            <div className="relative size-11.5 flex-none">
              <LogoMark size={46} label="FixIT Consul-Tech" className="block" />
              <span aria-hidden="true" className="absolute -right-0.75 -bottom-0.75 size-3 rounded-full border-2 border-white bg-pos" />
            </div>
            <div className="min-w-0">
              <div className="text-12 font-bold">
                Your FixIT team <span className="font-medium text-gray-500">· now</span>
              </div>
              <div className="mt-0.5 text-13 leading-140 text-gray-700">{heroDashboard.teamMessage}</div>
            </div>
          </div>

          {/* Floating: tax filed (tablet and up) */}
          <div
            className="float-card absolute top-[46%] -right-4.5 hidden items-center gap-2.5 rounded-14 bg-white py-2.5 pl-2.5 pr-3.5 text-gray-900 shadow-float-sm md:flex"
            style={float(2)}
          >
            <span aria-hidden="true" className="inline-flex size-8 items-center justify-center rounded-10 bg-pos-50 text-pos-700">
              <Check size={16} strokeWidth={2.4} />
            </span>
            <div>
              <div className="text-13 font-semibold">{heroDashboard.taxFiled.title}</div>
              <div className="text-12 text-gray-500">{heroDashboard.taxFiled.body}</div>
            </div>
          </div>

          {/* Floating: cash runway */}
          <div
            className="float-card absolute bottom-0 left-2 flex items-center gap-3 rounded-16 bg-white py-3 pl-3 pr-4 text-gray-900 shadow-float md:bottom-24 hero:-left-10"
            style={float(3)}
          >
            <svg width="48" height="48" viewBox="0 0 48 48" aria-hidden="true">
              <circle cx="24" cy="24" r="19" fill="none" className="stroke-sky-50" strokeWidth="6" />
              <circle
                className="animate-ring-fill stroke-brand [animation-delay:1300ms]"
                cx="24"
                cy="24"
                r="19"
                fill="none"
                strokeWidth="6"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="75 100"
                transform="rotate(-90 24 24)"
              />
            </svg>
            <div>
              <div className="text-12 text-gray-500">Cash runway</div>
              <div className="font-display text-20 font-semibold tabular-nums">{heroDashboard.runway}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
