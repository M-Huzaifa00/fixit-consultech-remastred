import Link from "next/link";
import { featuredResources } from "@/data/home";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Container } from "@/components/ui/Container";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { routes } from "@/lib/routes";

export function ResourcesPreview() {
  return (
    <section aria-labelledby="resources-heading" className="border-y border-gray-200 bg-gray-50">
      <Container className="py-section">
        <SectionIntro
          id="resources-heading"
          eyebrow="Knowledge centre"
          title="Get smarter about your finances."
          headingClassName=""
          className="mb-10"
          aside={
            <ArrowLink href={routes.resources} className="text-brand">
              All resources
            </ArrowLink>
          }
        />

        <div className="carousel-mobile gap-5">
          {featuredResources.map((resource, i) => (
            <Reveal key={resource.title} index={i}>
              <Link
                href={resource.href}
                className="lift flex h-full flex-col overflow-hidden rounded-20 border border-gray-200 bg-white text-inherit no-underline transition-shadow hover:shadow-hover"
              >
                <PhotoSlot
                  scene={resource.scene}
                  ratio="aspect-[16/10]"
                  label={resource.photo}
                  sizes="(min-width: 768px) 33vw, 86vw"
                />
                <div className="flex flex-col gap-2.5 px-5.5 pt-5 pb-6">
                  <div className="flex items-center gap-2.5 text-12">
                    <span className="rounded-full bg-sky-50 px-2.25 py-0.75 font-semibold text-brand-700">{resource.tag}</span>
                    <span className="text-gray-500">{resource.time}</span>
                  </div>
                  <h3 className="m-0 font-display text-20 font-semibold leading-130 text-gray-900">{resource.title}</h3>
                  <span aria-hidden="true" className="mt-1 text-14 font-semibold text-brand">
                    Read the guide →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
