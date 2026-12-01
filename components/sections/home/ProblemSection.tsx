import { problemQuestions } from "@/data/home";
import { ceo } from "@/data/team";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Chip } from "@/components/ui/Chip";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconTile } from "@/components/ui/IconTile";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

export function ProblemSection() {
  return (
    <section aria-labelledby="problem-heading" className="border-b border-sky-100 bg-sky-50">
      <Container className="py-section">
        <div className="mb-[clamp(2rem,4vw,3.5rem)] flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <div className="flex max-w-190 flex-col gap-4">
            <Eyebrow as="div" tone="brandDark">
              Sound familiar?
            </Eyebrow>
            <h2
              id="problem-heading"
              className="m-0 font-display text-problem font-semibold leading-104 tracking-tighter text-navy text-balance"
            >
              Spreadsheets can’t answer the questions that matter.
            </h2>
          </div>
          <div className="flex max-w-90 flex-col gap-2">
            <p className="m-0 text-18 leading-155 text-gray-600">We answer these every month, before you have to ask.</p>
            <ArrowLink href="#how" className="text-16 text-brand-700">
              See what a FixIT month looks like
            </ArrowLink>
          </div>
        </div>

        <div className="flex flex-wrap items-start">
          <div className="relative min-w-0 flex-[1_1_380px] split:max-w-[44%]">
            <PhotoSlot
              scene="portrait"
              ratio="aspect-[4/5]"
              className="rounded-24"
              chip={false}
              src={ceo.photo}
              label={`${ceo.name}, FixIT Consul-Tech`}
              sizes="(min-width: 900px) 44vw, 100vw"
              caption={{
                name: ceo.name,
                title: `${ceo.role} · FixIT Consul-Tech`,
                note: "Works through these questions with clients every month, in plain English.",
              }}
              captionClassName="split:max-w-[calc(100%-6.5rem)]"
            />
          </div>

          <ul className="relative z-1 m-0 grid min-w-0 flex-[1.3_1_520px] list-none grid-cols-1 gap-4 p-0 pt-6 md:grid-cols-2 split:-ml-16 split:pt-18">
            {problemQuestions.map((q, i) => (
              <li key={q.number} className={cn(i % 2 === 1 && "md:translate-y-10")}>
                <Reveal index={i} className="h-full">
                  <article className="lift flex h-full flex-col gap-4.5 rounded-20 border border-sky-100 bg-white p-6 shadow-card">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-15 font-semibold tabular-nums text-brand">{q.number}</span>
                      <IconTile icon={q.icon} size="custom" className="size-10 rounded-12" />
                    </div>
                    <h3 className="m-0 font-display text-22 font-semibold leading-125 tracking-subtle text-gray-900">{q.text}</h3>
                    <div className="mt-auto flex items-center justify-between gap-2.5 border-t border-dashed border-sky-100 pt-3.5">
                      <span className="text-13 text-gray-500">{q.where}</span>
                      <Chip tone={q.tone}>{q.chip}</Chip>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
