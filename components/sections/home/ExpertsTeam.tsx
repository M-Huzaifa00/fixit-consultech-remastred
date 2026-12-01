import { leadership } from "@/data/team";
import { Container } from "@/components/ui/Container";
import { LinkedInIcon } from "@/components/ui/LinkedInIcon";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { Reveal } from "@/components/ui/Reveal";
import { SectionIntro } from "@/components/ui/SectionIntro";

export function ExpertsTeam() {
  return (
    <section aria-labelledby="team-heading" className="border-y border-sky-100 bg-sky-50">
      <Container className="py-section">
        <SectionIntro
          id="team-heading"
          eyebrow="Meet the experts"
          eyebrowTone="brandDark"
          title="The people behind your numbers."
          className="mb-10"
          aside={
            <div className="flex max-w-105 items-center gap-4">
              <span className="font-display text-48 font-semibold leading-none tracking-tighter text-brand">250+</span>
              <p className="m-0 text-16 leading-150 text-gray-600">
                accountants, tax specialists and CFOs. Here are a few you might work with.
              </p>
            </div>
          }
        />

        <ul className="m-0 grid list-none grid-cols-2 gap-4 p-0 md:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
          {leadership.map((person, i) => (
            <li key={person.name}>
              <Reveal index={i} className="h-full">
                <article className="lift flex h-full flex-col overflow-hidden rounded-22 border border-sky-100 bg-white">
                  <div className="px-2.5 pt-2.5">
                    <PhotoSlot
                      scene="portrait"
                      ratio="aspect-[4/4.4]"
                      className="rounded-16"
                      src={person.photo}
                      label={person.photoAlt}
                      sizes="(min-width: 1024px) 280px, 50vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-2 px-4.5 pt-4 pb-5">
                    <h3 className="m-0 text-18 font-bold text-gray-900">{person.name}</h3>
                    <div className="text-14 font-semibold text-brand-700">{person.role}</div>
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-6 bg-gray-50 px-2 py-0.75 text-12 font-semibold text-gray-700">[Qualification]</span>
                      <span className="rounded-6 bg-gray-50 px-2 py-0.75 text-12 font-semibold text-gray-700">[Qualification]</span>
                    </div>
                    <p className="m-0 mt-0.5 text-14 leading-150 text-gray-600">{person.bio}</p>
                    <span className="mt-auto inline-flex min-h-8 items-center gap-1.5 pt-2 text-13 font-semibold text-gray-500">
                      <LinkedInIcon />
                      LinkedIn · [confirm]
                    </span>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
