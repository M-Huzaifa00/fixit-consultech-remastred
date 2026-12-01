import Link from "next/link";
import { footerGroups, footerLegal, socialLinks } from "@/data/navigation";
import { Logo } from "@/components/ui/Logo";
import { SmartLink } from "@/components/ui/SmartLink";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";
import { NewsletterForm } from "./NewsletterForm";

export function Footer() {
  return (
    <footer className="defer-render border-t border-white/8 bg-navy font-sans text-slate-300">
      <div className="mx-auto box-border max-w-site px-gutter pt-[clamp(3.5rem,7vw,5.5rem)] pb-8">
        <div className="flex flex-wrap justify-between gap-10 border-b border-white/8 pb-12">
          <div className="flex max-w-105 flex-[1_1_320px] flex-col gap-4">
            <Link href={routes.home} aria-label="FixIT Consul-Tech home" className="inline-flex min-h-11 items-center self-start">
              <Logo variant="white" height={48} />
            </Link>
            <p className="m-0 text-15 leading-160 text-gray-400">
              Empowering businesses with trusted, secure, and scalable accounting and tech solutions.
            </p>
            <div className="flex flex-col gap-1.5 text-15">
              <a href={`mailto:${site.email}`} className="inline-flex min-h-8 items-center self-start text-slate-200 no-underline hover:text-white">
                {site.email}
              </a>
              <a href={site.phoneHref} className="inline-flex min-h-8 items-center self-start text-slate-200 no-underline hover:text-white">
                {site.phone}
              </a>
            </div>
          </div>
          <NewsletterForm variant="dark" />
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-12 md:grid-cols-5">
          {footerGroups.map((group) => (
            <div key={group.title}>
              <h2 className="m-0 mb-3 text-13 font-semibold uppercase tracking-caps text-white">{group.title}</h2>
              <ul className="m-0 flex list-none flex-col p-0">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <SmartLink href={link.href} className="inline-flex min-h-9 items-center text-15 text-gray-400 no-underline hover:text-white">
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-6 text-14 text-gray-400">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>© 2026 {site.name}</span>
            {footerLegal.map((link) => (
              <SmartLink key={link.label} href={link.href} className="inline-flex min-h-11 items-center text-gray-400 no-underline hover:text-white">
                {link.label}
              </SmartLink>
            ))}
          </div>
          <div className="flex gap-2">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="inline-flex min-h-11 items-center rounded-10 border border-white/12 px-3.5 font-medium text-slate-200 no-underline transition-colors hover:border-white/30 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
