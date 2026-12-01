import { clientLogos } from "@/data/home";

function LogoItem({ name }: { name: string }) {
  return (
    <span className="flex h-11 items-center gap-2.5 whitespace-nowrap px-10 font-display text-20 font-semibold tracking-subtle text-gray-500">
      <span aria-hidden="true" className="box-border size-5.5 rounded-6 border-2 border-current" />
      {name}
    </span>
  );
}

/** Client names scrolling in a slow marquee; pauses on hover and focus, static under reduced motion. */
export function LogoStrip() {
  return (
    <section aria-labelledby="clients-heading" className="bg-white pt-9 pb-10">
      <h2 id="clients-heading" className="m-0 mb-4.5 text-center text-13 font-medium text-gray-500">
        Trusted by forward-thinking companies
      </h2>
      <div className="fade-edges-x pause-on-hover overflow-hidden">
        <div className="flex w-max animate-marquee">
          <ul className="m-0 flex list-none p-0">
            {clientLogos.map((name) => (
              <li key={name}>
                <LogoItem name={name} />
              </li>
            ))}
          </ul>
          <div aria-hidden="true" className="flex">
            {clientLogos.map((name) => (
              <LogoItem key={name} name={name} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
