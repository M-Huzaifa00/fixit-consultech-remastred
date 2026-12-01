import { Camera } from "lucide-react";
import { caseStudy, testimonials } from "@/data/home";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { Stars } from "@/components/ui/Stars";
import { cn } from "@/lib/cn";

function RatingBadge({ platform }: { platform: string }) {
  return (
    <div className="flex items-center gap-3 rounded-14 border border-gray-200 px-4 py-3">
      <span className="font-display text-26 font-semibold tabular-nums">5.0</span>
      <span>
        <Stars className="block text-13 tracking-stars" />
        <span className="block text-13 font-semibold text-gray-700">on {platform}</span>
      </span>
    </div>
  );
}

function QuoteMark() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" className="fill-sky-300">
      <path d="M3 21c3 0 7-1 7-8V5H3v8h4c0 4-2 5-4 5zM14 21c3 0 7-1 7-8V5h-7v8h4c0 4-2 5-4 5z" />
    </svg>
  );
}

export function Customers() {
  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="bg-white">
      <Container className="py-section">
        <SectionIntro
          id="reviews-heading"
          eyebrow="Customers"
          title="Finance leaders who sleep better."
          className="mb-10"
          aside={
            <div className="flex flex-wrap gap-3">
              <RatingBadge platform="Capterra" />
              <RatingBadge platform="GetApp" />
            </div>
          }
        />

        {/* Case study */}
        <article className="mb-6 flex flex-wrap overflow-hidden rounded-28 bg-gray-50">
          <div className="relative min-h-90 min-w-0 flex-[1_1_460px]">
            <PhotoSlot fill scene="team" label={caseStudy.photo} />
            <div className="absolute bottom-5 left-5 w-[min(300px,calc(100%-2.5rem))] rounded-16 bg-white px-4 py-3.5 shadow-pop-lg">
              <div className="flex justify-between text-12">
                <span className="font-semibold">Reporting accuracy</span>
                <span className="text-gray-500">Illustrative</span>
              </div>
              <svg
                viewBox="0 0 200 64"
                className="mt-2 block h-auto w-full"
                role="img"
                aria-label="Illustrative trend line rising after the NetSuite implementation; real figures to be confirmed"
              >
                <line x1="96" y1="0" x2="96" y2="64" className="stroke-gray-300" strokeDasharray="3 3" />
                <path
                  d="M0 46 L16 50 L32 42 L48 52 L64 44 L80 48 L96 40 L112 32 L128 26 L144 22 L160 18 L176 14 L200 10"
                  fill="none"
                  className="stroke-brand"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <div aria-hidden="true" className="flex justify-between text-11 text-gray-500">
                <span>Before</span>
                <span>NetSuite live</span>
                <span>After</span>
              </div>
            </div>
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4.5 p-[clamp(1.5rem,4vw,2.75rem)]">
            <Chip tone="pos" className="self-start">
              {caseStudy.tag}
            </Chip>
            <h3 className="m-0 font-display text-case font-semibold leading-115 text-navy">{caseStudy.title}</h3>
            <dl className="m-0 flex flex-col gap-3">
              {caseStudy.steps.map((step, i) => (
                <div
                  key={step.label}
                  className={cn(
                    "grid grid-cols-[110px_1fr] gap-3",
                    i < caseStudy.steps.length - 1 && "border-b border-gray-200 pb-3",
                  )}
                >
                  <dt className={cn("text-12 font-bold uppercase tracking-label", step.tone)}>{step.label}</dt>
                  <dd className="m-0 text-15 leading-155 text-gray-700">{step.body}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-3">
              {caseStudy.metrics.map((metric, i) => (
                <div key={i} className="flex-[1_1_120px] rounded-12 border border-dashed border-sky-300 bg-white p-3.5">
                  <div className="font-display text-24 font-semibold text-navy">{metric.value}</div>
                  <div className="text-12 text-gray-500">{metric.label}</div>
                </div>
              ))}
            </div>
            <ArrowLink href="#" className="text-brand">
              Read the full story
            </ArrowLink>
          </div>
        </article>

        {/* Testimonials */}
        <div className="carousel-mobile gap-5">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} index={i}>
              <figure
                className={cn(
                  "lift m-0 flex h-full flex-col gap-5 rounded-20 border p-6.5",
                  t.highlight ? "border-sky-100 bg-sky-50" : "border-gray-200 bg-white",
                )}
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-8 border border-dashed border-sky-300 px-2.5 py-1.5 font-display text-13 font-semibold text-gray-600">
                    {t.company} · logo
                  </span>
                  <QuoteMark />
                </div>
                <blockquote className="m-0 text-17 leading-160 text-gray-700">{t.quote}</blockquote>
                <figcaption className="mt-auto flex items-center gap-3">
                  <span
                    title="Client photo, with permission"
                    className="bg-avatar-client relative inline-flex size-13 flex-none items-center justify-center rounded-full text-15 font-bold text-brand-700"
                  >
                    {t.initials}
                    <span
                      aria-hidden="true"
                      className="absolute -right-0.5 -bottom-0.5 inline-flex size-5 items-center justify-center rounded-full border border-gray-200 bg-white"
                    >
                      <Camera size={11} strokeWidth={2.2} className="text-brand" />
                    </span>
                  </span>
                  <span className="min-w-0">
                    <span className="block text-15 font-semibold">{t.name}</span>
                    <span className="block text-13 text-gray-600">
                      {t.role}, {t.company}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
