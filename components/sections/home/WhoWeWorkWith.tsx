import { Check } from "lucide-react";
import { audiences } from "@/data/home";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { CheckList } from "@/components/ui/CheckList";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";

const cardTitle = "m-0 mt-1 font-display text-24 font-semibold";
const listClass = "gap-2.5 text-15";

export function WhoWeWorkWith() {
  const { startups, growing, agencies } = audiences;

  return (
    <section aria-labelledby="who-heading" className="border-y border-gray-200 bg-gray-50">
      <Container className="py-section">
        <div className="mb-11 flex max-w-180 flex-col gap-4">
          <Eyebrow as="div">Who we work with</Eyebrow>
          <h2 id="who-heading" className="m-0 font-display text-section font-semibold leading-106 tracking-tight text-navy">
            Built for where you are, and where you’re going.
          </h2>
        </div>

        <div className="carousel-mobile items-stretch gap-5">
          {/* Startups */}
          <Reveal index={0}>
            <article className="lift flex h-full flex-col overflow-hidden rounded-24 border border-gray-200 bg-white">
              <div className="relative">
                <PhotoSlot scene="team" ratio="aspect-[4/3]" label={startups.photo} sizes="(min-width: 768px) 33vw, 86vw" />
                <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-12 bg-white px-3 py-2 text-12 font-semibold text-gray-900 shadow-chip">
                  <span aria-hidden="true" className="inline-flex size-4.5 items-center justify-center rounded-full bg-pos-50 text-pos-700">
                    <Check size={10} strokeWidth={3.2} />
                  </span>
                  {startups.badge}
                </span>
              </div>
              <div className="flex flex-1 flex-col gap-3.5 p-6">
                <div>
                  <span className="text-13 font-semibold text-brand">{startups.eyebrow}</span>
                  <h3 className={cardTitle}>{startups.title}</h3>
                </div>
                <CheckList items={startups.points} iconSize={18} className={cn(listClass, "text-gray-700")} />
                <ArrowLink href={routes.saas} className="mt-auto text-brand">
                  Learn more<span className="sr-only"> about working with startups</span>
                </ArrowLink>
              </div>
            </article>
          </Reveal>

          {/* Growing businesses */}
          <Reveal index={1}>
            <article className="lift relative flex h-full min-h-140 flex-col justify-end overflow-hidden rounded-24 bg-navy text-white">
              <PhotoSlot fill scene="architecture" label={growing.photo} sizes="(min-width: 768px) 33vw, 86vw" />
              <div aria-hidden="true" className="bg-card-scrim absolute inset-0" />
              <div className="relative flex flex-col gap-3.5 p-6">
                <span className="self-start rounded-12 border border-white/20 bg-white/12 px-3 py-2 text-12 font-semibold">{growing.badge}</span>
                <div>
                  <span className="text-13 font-semibold text-sky-400">{growing.eyebrow}</span>
                  <h3 className={cn(cardTitle, "text-white")}>{growing.title}</h3>
                </div>
                <CheckList items={growing.points} iconSize={18} iconClassName="text-sky-400" className={cn(listClass, "text-white")} />
                <ArrowLink href={routes.saas} className="text-white">
                  Learn more<span className="sr-only"> about working with growing businesses</span>
                </ArrowLink>
              </div>
            </article>
          </Reveal>

          {/* Services & agencies */}
          <Reveal index={2}>
            <article className="lift flex h-full flex-col overflow-hidden rounded-24 border border-gray-200 bg-white">
              <div className="flex flex-col gap-3.5 p-6">
                <div>
                  <span className="text-13 font-semibold text-brand">{agencies.eyebrow}</span>
                  <h3 className={cardTitle}>{agencies.title}</h3>
                </div>
                <CheckList items={agencies.points} iconSize={18} className={cn(listClass, "text-gray-700")} />
                <ArrowLink href={routes.saas} className="text-brand">
                  Learn more<span className="sr-only"> about working with services firms and agencies</span>
                </ArrowLink>
              </div>
              <div className="relative mt-auto">
                <PhotoSlot scene="desk" ratio="aspect-[16/11]" label={agencies.photo} sizes="(min-width: 768px) 33vw, 86vw" />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-3.5 top-3.5 flex flex-col gap-1.5 rounded-14 bg-white px-3.5 py-3 shadow-overlay"
                >
                  <div className="text-11 font-semibold text-gray-500">Margin by client</div>
                  {agencies.margins.map((m) => (
                    <div key={m.client} className="flex items-center gap-2 text-11 text-gray-700">
                      <span className="w-13">{m.client}</span>
                      <span className={cn("h-2 rounded-full", m.tone)} style={{ width: m.width }} />
                      <span>{m.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
