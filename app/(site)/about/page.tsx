import { MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { aboutStats, story, teamPhotos, values } from "@/data/about";
import { offices } from "@/data/navigation";
import { leadership } from "@/data/team";
import { InnerIntro, InnerSection, innerBody, innerCard, innerH3 } from "@/components/sections/inner/InnerSection";
import { CtaBand } from "@/components/sections/layout/CtaBand";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconTile } from "@/components/ui/IconTile";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";

export const metadata = pageMetadata({
  title: "Why FixIT — About Us",
  description:
    "Since 2016, FixIT Consul-Tech has helped 1,000+ businesses get their numbers right. Meet the leadership team, our values and our four offices.",
  path: routes.about,
});

const grid = "grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))] gap-5";

export default function AboutPage() {
  return (
    <div className="text-ink">
      {/* Hero */}
      <section aria-labelledby="about-heading" className="border-b border-slate-200 bg-slate-50">
        <Container className="py-[clamp(3.5rem,8vw,6.5rem)]">
          <div className="flex max-w-225 flex-col gap-5.5">
            <Eyebrow tone="indigo">Why FixIT</Eyebrow>
            <h1
              id="about-heading"
              className="m-0 font-display text-page-about font-semibold leading-104 tracking-tight text-balance"
            >
              We run finance like software: precise, secure and built to scale.
            </h1>
            <p className="m-0 max-w-180 text-lead-lg leading-160 text-slate-600">
              Since 2016, FixIT Consul-Tech has helped more than 1,000 businesses across the U.S. and North America get their numbers
              right, and use them.
            </p>
          </div>
          <dl className="m-0 mt-14 grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] border-t border-slate-200">
            {aboutStats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse pt-6 pr-6">
                <dt className={innerBody}>{stat.label}</dt>
                <dd className="m-0 font-display text-stat-xl font-semibold tracking-tighter tabular-nums">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Story */}
      <InnerSection labelledBy="story-heading">
        <div className="flex flex-wrap items-start gap-[clamp(2rem,5vw,4.5rem)]">
          <div className="min-w-0 flex-[1_1_360px]">
            <InnerIntro id="story-heading" eyebrow="Our story" title="From a small team to a global finance partner." className="">
              <p className={cn(innerBody, "mt-4")}>
                [Founding story from FixIT: who started it, why, and what problem they saw founders struggling with.]
              </p>
            </InnerIntro>
          </div>
          <ol className="relative m-0 min-w-0 flex-[1_1_560px] list-none p-0">
            {story.map((item) => (
              <li key={item.title} className="flex gap-5 pb-8">
                <div aria-hidden="true" className="flex flex-none flex-col items-center">
                  <span
                    className={cn(
                      "box-content size-3.5 rounded-full border-3 border-indigo-50",
                      item.major ? "bg-indigo-600" : "bg-indigo-400",
                    )}
                  />
                  <span className="mt-1.5 w-0.5 flex-1 bg-slate-200" />
                </div>
                <div>
                  <div className="font-display text-15 font-semibold tabular-nums text-indigo-700">{item.year}</div>
                  <h3 className={cn(innerH3, "mt-1")}>{item.title}</h3>
                  <p className={cn(innerBody, "mt-1.5")}>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </InnerSection>

      {/* Global team */}
      <InnerSection alt labelledBy="team-photos-heading">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
          <InnerIntro id="team-photos-heading" eyebrow="Global team" title="Global team, local expertise." className="max-w-160" />
          <p className={cn(innerBody, "max-w-105")}>
            Accountants, tax specialists and CFOs working as one team across North America and South Asia.
          </p>
        </div>
        <ul
          aria-label="Team photography placeholders"
          className="m-0 grid list-none auto-rows-[200px] grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4 p-0"
        >
          {teamPhotos.map((photo, i) => (
            <li
              key={i}
              className={cn(
                "box-border flex items-end rounded-16 bg-indigo-50 p-3 text-12 font-medium text-indigo-700",
                photo.tall && "row-span-2",
              )}
            >
              {photo.label}
            </li>
          ))}
        </ul>
      </InnerSection>

      {/* Values */}
      <InnerSection labelledBy="values-heading">
        <InnerIntro id="values-heading" eyebrow="Values" title="What we hold ourselves to." className="mb-10 max-w-170" />
        <ul className={cn(grid, "m-0 list-none p-0")}>
          {values.map((value) => (
            <li key={value.title} className={cn(innerCard, "flex flex-col gap-3.5")}>
              <IconTile icon={value.icon} tone="indigo" strokeWidth={1.5} />
              <h3 className={innerH3}>{value.title}</h3>
              <p className={innerBody}>{value.body}</p>
            </li>
          ))}
        </ul>
      </InnerSection>

      {/* Leadership */}
      <InnerSection alt labelledBy="leadership-heading">
        <InnerIntro
          id="leadership-heading"
          eyebrow="Leadership"
          title="The people accountable for your numbers."
          className="mb-10 max-w-170"
        />
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,230px),1fr))] gap-4 p-0">
          {leadership.map((person) => (
            <li key={person.name}>
              <article className="h-full overflow-hidden rounded-18 border border-slate-200 bg-white">
                <div className="relative flex aspect-square items-center justify-center overflow-hidden bg-indigo-50 font-display text-36 font-semibold text-indigo-700">
                  <span aria-hidden="true">{person.initials}</span>
                  <Image
                    src={person.photo}
                    alt={person.name}
                    fill
                    placeholder="blur"
                    sizes="(min-width: 1024px) 290px, (min-width: 640px) 45vw, 100vw"
                    className="object-cover object-[50%_20%]"
                  />
                </div>
                <div className="p-4.5">
                  <h3 className="m-0 text-17 font-semibold">{person.name}</h3>
                  <p className="m-0 mt-1 text-14 font-medium text-indigo-700">{person.role}</p>
                  <p className="m-0 mt-2 text-14 leading-150 text-slate-600">{person.bio}</p>
                  <a
                    href="#"
                    className="inline-flex min-h-11 items-center gap-1.5 text-14 font-semibold text-indigo-700 no-underline hover:underline"
                  >
                    <LinkedInIcon />
                    LinkedIn<span className="sr-only"> profile of {person.name}</span> →
                  </a>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </InnerSection>

      {/* Offices */}
      <InnerSection id="offices" labelledBy="offices-heading">
        <InnerIntro id="offices-heading" eyebrow="Offices" title="Four offices. One team." className="mb-10 max-w-170" />
        <ul className={cn(grid, "m-0 list-none p-0")}>
          {offices.map((office) => {
            const hasPage = office.href === routes.houston;
            const body = (
              <>
                <div aria-hidden="true" className="bg-office-map flex h-30 items-center justify-center rounded-12">
                  <MapPin size={28} strokeWidth={1.5} className="fill-indigo-600 text-white" />
                </div>
                <h3 className="m-0 font-display text-19 font-semibold leading-125 text-ink">{office.city}</h3>
                <p className="m-0 text-14 leading-160 text-slate-600">
                  {office.country} · {office.timezone}
                </p>
                <p className="m-0 text-14 leading-160 text-slate-500">[Street address]</p>
                <span className="inline-flex min-h-8 items-center text-14 font-semibold text-indigo-700">
                  {office.shortCity} office{hasPage ? " →" : ""}
                </span>
              </>
            );
            return (
              <li key={office.label}>
                {hasPage ? (
                  <Link
                    href={office.href}
                    className={cn(innerCard, "flex h-full flex-col gap-2.5 text-inherit no-underline transition-shadow hover:shadow-hover")}
                  >
                    {body}
                  </Link>
                ) : (
                  <div className={cn(innerCard, "flex h-full flex-col gap-2.5")}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </InnerSection>

      {/* Careers */}
      <section id="careers" aria-labelledby="careers-heading" className="pb-[clamp(4rem,9vw,7.5rem)]">
        <Container>
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-24 bg-ink-800 p-[clamp(1.75rem,5vw,3.5rem)] text-slate-50">
            <div className="max-w-160">
              <Eyebrow tone="indigoLight" className="mb-3.5">
                Careers
              </Eyebrow>
              <h2 id="careers-heading" className="m-0 font-display text-h2-card font-semibold leading-110 tracking-snug text-white">
                Join 250+ finance experts.
              </h2>
              <p className="m-0 mt-3 text-16 leading-160 text-slate-300">
                Open roles for accountants, tax specialists and CFOs in Miami Lakes, Houston, Vancouver and Islamabad.
              </p>
            </div>
            <ButtonLink href="#" variant="inkLight">
              See open roles
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand />
    </div>
  );
}
