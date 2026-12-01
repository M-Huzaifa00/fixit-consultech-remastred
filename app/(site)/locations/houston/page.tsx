import { MapPin } from "lucide-react";
import Link from "next/link";
import { houstonAreas, houstonFaqs, houstonServiceBlurbs } from "@/data/houston";
import { serviceMenu } from "@/data/navigation";
import { InnerIntro, InnerSection, innerCard } from "@/components/sections/inner/InnerSection";
import { CtaBand } from "@/components/sections/layout/CtaBand";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DisclosureList } from "@/components/ui/Disclosure";
import { IconTile } from "@/components/ui/IconTile";
import { cn } from "@/lib/cn";
import { pageMetadata } from "@/lib/metadata";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Houston Accounting & Bookkeeping Firm",
  description:
    "Bookkeeping, tax and fractional CFO services for Houston startups and growing businesses, from a local office backed by 250+ finance experts.",
  path: routes.houston,
});

const h3 = "m-0 font-display text-20 font-semibold leading-125 text-ink";

export default function HoustonPage() {
  return (
    <div className="text-ink">
      {/* Hero */}
      <section aria-labelledby="houston-heading" className="border-b border-slate-200 bg-slate-50">
        <Container className="pt-[clamp(2rem,5vw,3.5rem)] pb-[clamp(3.5rem,8vw,6rem)]">
          <Breadcrumb
            className="mb-7"
            items={[
              { label: "Home", href: routes.home },
              { label: "Locations", href: routes.offices },
            ]}
            current="Houston, TX"
          />
          <div className="flex flex-wrap items-center gap-[clamp(2rem,5vw,4rem)]">
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
              <span className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-white px-3 py-1.5 text-13 font-medium text-slate-700">
                <MapPin aria-hidden="true" size={14} strokeWidth={2} className="text-indigo-600" />
                Houston office · Central Time
              </span>
              <h1 id="houston-heading" className="m-0 font-display text-page-local font-semibold leading-106 tracking-tight text-balance">
                Accounting &amp; bookkeeping firm in Houston, TX.
              </h1>
              <p className="m-0 text-lead leading-160 text-slate-600">
                Bookkeeping, tax and fractional CFO services for Houston startups and growing businesses, from a local office backed by
                250+ finance experts.
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={routes.consultation} variant="indigo">
                  Book a free consultation
                </ButtonLink>
                <ButtonLink href={site.phoneHref} variant="secondary">
                  Call {site.phone}
                </ButtonLink>
              </div>
              <p className="m-0 text-14 text-slate-500">
                <span aria-hidden="true">★★★★★ </span>5.0 on Capterra &amp; GetApp
              </p>
            </div>
            <div className={cn(innerCard, "min-w-0 flex-[1_1_440px] rounded-22 p-7")}>
              <h2 className={cn(h3, "mb-4.5")}>FixIT Consul-Tech, Houston</h2>
              <dl className="m-0 grid grid-cols-[110px_1fr] gap-x-4 gap-y-3 text-15">
                <dt className="text-slate-500">Address</dt>
                <dd className="m-0 font-medium">
                  [Street address]
                  <br />
                  Houston, TX [ZIP]
                </dd>
                <dt className="text-slate-500">Phone</dt>
                <dd className="m-0 font-medium">
                  <a href={site.phoneHref} className="text-ink no-underline hover:underline">
                    {site.phone}
                  </a>
                </dd>
                <dt className="text-slate-500">Email</dt>
                <dd className="m-0 font-medium break-all">
                  <a href={`mailto:${site.email}`} className="text-ink no-underline hover:underline">
                    {site.email}
                  </a>
                </dd>
                <dt className="text-slate-500">Hours</dt>
                <dd className="m-0 font-medium">[Mon–Fri, 9:00 AM–6:00 PM CT]</dd>
              </dl>
              <a href="#map" className="mt-3 inline-flex min-h-11 items-center gap-1.5 font-semibold text-indigo-700 no-underline hover:underline">
                Get directions →
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <InnerSection spacing="md" labelledBy="houston-services-heading">
        <InnerIntro
          id="houston-services-heading"
          eyebrow="Services in Houston"
          title="Everything finance, for Houston businesses."
          size="local"
          className="mb-10 max-w-170"
        />
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-4 p-0">
          {serviceMenu.map((service) => (
            <li key={service.name}>
              <Link
                href={service.href}
                className={cn(innerCard, "flex h-full flex-col gap-3 text-inherit no-underline transition-shadow hover:shadow-hover")}
              >
                <IconTile icon={service.icon} tone="indigo" strokeWidth={1.5} />
                <h3 className="m-0 font-display text-18 font-semibold leading-125">{service.name}</h3>
                <p className="m-0 text-15 leading-160 text-slate-600">{houstonServiceBlurbs[service.name]}</p>
              </Link>
            </li>
          ))}
        </ul>
      </InnerSection>

      {/* Map */}
      <InnerSection alt spacing="md" id="map" labelledBy="houston-map-heading">
        <div className="relative min-h-110 overflow-hidden rounded-24 border border-slate-200">
          <div role="img" aria-label="Map placeholder showing the Houston office location" className="bg-city-map absolute inset-0">
            <div className="absolute -inset-x-[5%] top-[58%] h-7 -rotate-8 bg-indigo-200 opacity-60" />
            <div className="absolute -inset-y-[10%] left-[30%] w-3.5 rotate-18 bg-white" />
            <div className="absolute -inset-x-[10%] top-[30%] h-3 bg-white" />
            <div className="absolute top-[34%] left-[58%] flex -translate-x-1/2 -translate-y-full flex-col items-center">
              <span className="mb-1.5 whitespace-nowrap rounded-8 bg-ink px-2.5 py-1.5 text-12 font-semibold text-white">FixIT Houston</span>
              <MapPin size={34} strokeWidth={1.5} className="fill-indigo-600 text-white" />
            </div>
            <span className="absolute top-4 right-4 rounded-8 bg-white/90 px-2.5 py-1 text-12 text-slate-600">[Embedded map]</span>
          </div>
          <div className="absolute inset-x-6 bottom-6 max-w-95 rounded-16 border border-slate-200 bg-white p-5 shadow-map">
            <h2 id="houston-map-heading" className="m-0 font-display text-18 font-semibold leading-125">
              Visit or call our Houston team
            </h2>
            <p className="m-0 mt-1.5 text-14 leading-160 text-slate-600">
              [Street address], Houston, TX [ZIP] · [Parking / building notes]
            </p>
            <div className="mt-3.5 flex flex-wrap gap-2">
              <ButtonLink href="#" variant="indigo" size="sm">
                Open in Maps
              </ButtonLink>
              <ButtonLink href={site.phoneHref} variant="secondary" size="sm">
                Call office
              </ButtonLink>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <h2 className="m-0 mb-3.5 font-display text-20 font-semibold leading-125">
            Areas we serve <span className="text-14 font-normal text-slate-500">[confirm list]</span>
          </h2>
          <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
            {houstonAreas.map((area) => (
              <li
                key={area}
                className="inline-flex min-h-10 items-center rounded-full border border-slate-200 bg-white px-3.5 text-14 font-medium text-slate-700"
              >
                {area}
              </li>
            ))}
          </ul>
        </div>
      </InnerSection>

      {/* Testimonials */}
      <InnerSection spacing="md" labelledBy="houston-clients-heading">
        <InnerIntro id="houston-clients-heading" eyebrow="Houston clients" title="What local businesses say." size="local" className="mb-10 max-w-170" />
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
          {[0, 1].map((i) => (
            <figure key={i} className={cn(innerCard, "m-0 flex flex-col gap-5")}>
              <span role="img" aria-label="5 out of 5 stars" className="tracking-stars-lg text-star">
                ★★★★★
              </span>
              <blockquote className="m-0 text-17 leading-160 text-slate-700">“[Approved quote from a Houston-based client.]”</blockquote>
              <figcaption className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-800"
                >
                  —
                </span>
                <span>
                  <strong className="block">[Client name]</strong>
                  <span className="text-14 text-slate-500">[Title], [Company], Houston</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </InnerSection>

      {/* FAQ */}
      <InnerSection alt spacing="md" labelledBy="houston-faq-heading">
        <div className="mx-auto max-w-205">
          <InnerIntro id="houston-faq-heading" eyebrow="Houston FAQ" title="Local questions, answered." size="local" className="mb-7" />
          <DisclosureList items={houstonFaqs} bordered />
        </div>
      </InnerSection>

      <CtaBand headline="Houston’s finance team, on your side." sub="Book a free 30-minute consultation with our Houston office." />
    </div>
  );
}
