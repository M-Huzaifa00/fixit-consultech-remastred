import { Phone } from "lucide-react";
import ctaPhoto from "@/public/images/cta-team.jpg";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PhotoSlot } from "@/components/ui/PhotoSlot";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";

type CtaBandProps = {
  headline?: string;
  sub?: string;
};

/** Final call to action shown above the footer on every page. */
export function CtaBand({
  headline = "Get your finances in order. For good.",
  sub = "Book a free 30-minute consultation with a FixIT finance expert.",
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-heading" className="defer-render relative overflow-hidden bg-navy font-sans text-white">
      <PhotoSlot
        fill
        scene="team"
        chip={false}
        src={ctaPhoto}
        label="Accounting team collaborating around a table in a modern office"
        sizes="100vw"
      />
      <div aria-hidden="true" className="bg-cta-scrim absolute inset-0" />
      <div className="relative mx-auto box-border flex max-w-site flex-wrap items-center justify-between gap-x-12 gap-y-8 px-gutter py-[clamp(4.5rem,9vw,7.5rem)]">
        <div className="flex max-w-170 flex-[1_1_520px] flex-col gap-4.5">
          <Eyebrow as="div" tone="sky">
            Free consultation
          </Eyebrow>
          <h2
            id="cta-heading"
            className="m-0 font-display text-cta font-semibold leading-102 tracking-tighter text-white text-balance"
          >
            {headline}
          </h2>
          <p className="m-0 max-w-140 text-cta-sub leading-160 text-fog-100">{sub}</p>
        </div>
        <div className="flex flex-[0_1_380px] flex-col gap-3.5 rounded-22 border border-white/16 bg-navy/72 p-6">
          <ButtonLink href={routes.consultation} size="xl" arrow className="lift shadow-cta">
            Book a free consultation
          </ButtonLink>
          <a
            href={site.phoneHref}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-12 border border-white/24 font-semibold text-white no-underline transition-colors hover:bg-white/8"
          >
            <Phone aria-hidden="true" size={18} strokeWidth={1.75} className="text-sky-400" />
            {site.phone}
          </a>
          <div className="inline-flex items-center justify-center gap-2 text-14 text-fog">
            <span aria-hidden="true" className="size-2 rounded-full bg-mint" />
            Reply within 1 business day
          </div>
        </div>
      </div>
    </section>
  );
}
