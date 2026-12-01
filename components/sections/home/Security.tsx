import { MapPin } from "lucide-react";
import { securityItems } from "@/data/home";
import { offices } from "@/data/navigation";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconTile } from "@/components/ui/IconTile";
import { Reveal } from "@/components/ui/Reveal";
import { SmartLink } from "@/components/ui/SmartLink";

export function Security() {
  return (
    <section id="security" aria-labelledby="security-heading" className="bg-security relative overflow-hidden text-white">
      <Container className="relative py-section">
        <div className="mb-12 flex max-w-160 flex-col gap-4">
          <Eyebrow as="div" tone="sky">
            Security &amp; trust
          </Eyebrow>
          <h2 id="security-heading" className="m-0 font-display text-section font-semibold leading-106 tracking-tight text-white">
            Your financial data, protected like a bank.
          </h2>
          <p className="m-0 text-17 leading-160 text-fog">
            A global team is only an advantage if you can trust it. Here’s how we earn that.
          </p>
        </div>

        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,250px),1fr))] gap-4 p-0">
          {securityItems.map((item, i) => (
            <li key={item.title}>
              <Reveal index={i} className="h-full">
                <div className="lift bg-glass flex h-full flex-col gap-3.5 rounded-20 border border-white/10 p-6 shadow-inset-top">
                  <IconTile icon={item.icon} tone="gradient" size="lg" />
                  <h3 className="m-0 font-display text-20 font-semibold text-white">{item.title}</h3>
                  <p className="m-0 text-15 leading-160 text-fog">{item.body}</p>
                  {item.credentials && (
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-full bg-sky-400/12 px-2.5 py-1 text-12 font-medium text-sky-250">[Credential]</span>
                      <span className="rounded-full bg-sky-400/12 px-2.5 py-1 text-12 font-medium text-sky-250">[Credential]</span>
                    </div>
                  )}
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-white/12 pt-7">
          <div className="min-w-0 flex-[1_1_200px]">
            <div className="font-semibold text-white">4 offices · 3 countries</div>
            <div className="mt-1 text-14 text-fog">One team across North America and South Asia</div>
          </div>
          {offices.map((office) => (
            <SmartLink
              key={office.label}
              href={office.href}
              className="flex min-h-14 flex-[1_1_170px] items-center gap-3 rounded-14 border border-white/8 bg-white/5 px-3.5 py-2.5 text-white no-underline transition-colors hover:bg-white/10"
            >
              <MapPin aria-hidden="true" size={20} strokeWidth={1.75} className="flex-none text-sky-400" />
              <span>
                <span className="block text-15 font-semibold">{office.label}</span>
                <span className="block text-12 text-fog">{office.timezone}</span>
              </span>
            </SmartLink>
          ))}
        </div>
      </Container>
    </section>
  );
}
