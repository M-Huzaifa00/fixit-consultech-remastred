import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import { featuredService, industryMenu, serviceMenu, stages } from "@/data/navigation";
import { IconTile } from "@/components/ui/IconTile";
import type { MenuItem } from "@/types";

type MegaMenuProps = {
  menu: "services" | "industries";
  id: string;
  onNavigate: () => void;
};

function MenuList({ title, items, onNavigate }: { title: string; items: MenuItem[]; onNavigate: () => void }) {
  return (
    <div>
      <div className="mb-3 ml-3 text-12 font-semibold uppercase tracking-caps text-gray-500">{title}</div>
      <ul className="m-0 grid list-none grid-cols-2 gap-1 p-0">
        {items.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              onClick={onNavigate}
              className="flex gap-3.5 rounded-12 p-3 text-navy no-underline transition-colors hover:bg-gray-50"
            >
              <IconTile icon={item.icon} strokeWidth={1.5} />
              <span>
                <span className="block text-15 font-semibold">{item.name}</span>
                <span className="mt-0.5 block text-14 leading-145 text-gray-500">{item.description}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Full-width dropdown panel under the desktop header. */
export function MegaMenu({ menu, id, onNavigate }: MegaMenuProps) {
  return (
    <div id={id} className="absolute inset-x-0 top-full border-b border-gray-200 bg-white shadow-mega">
      <div className="mx-auto box-border grid max-w-wide grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-7 px-gutter-tight pt-7 pb-8">
        {menu === "services" ? (
          <>
            <MenuList title="Services" items={serviceMenu} onNavigate={onNavigate} />
            <Link
              href={featuredService.href}
              onClick={onNavigate}
              className="flex flex-col gap-3.5 rounded-16 bg-navy p-5.5 text-gray-50 no-underline transition-colors hover:bg-navy-700"
            >
              <span className="text-12 font-semibold uppercase tracking-caps text-sky-400">{featuredService.eyebrow}</span>
              <span className="font-display text-20 font-semibold leading-125">{featuredService.title}</span>
              <span className="flex flex-col gap-2 rounded-12 bg-white/6 p-3.5 text-13">
                {featuredService.done.map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <Check aria-hidden="true" size={14} strokeWidth={2.6} className="text-mint" />
                    {item}
                  </span>
                ))}
                <span className="flex items-center gap-2 text-sky-300">
                  <span aria-hidden="true" className="box-border size-3.5 rounded-full border-2 border-sky-400" />
                  {featuredService.pending}
                </span>
              </span>
              <span className="text-14 font-semibold text-sky-300">{featuredService.cta}</span>
            </Link>
          </>
        ) : (
          <>
            <MenuList title="By industry" items={industryMenu} onNavigate={onNavigate} />
            <div className="rounded-16 border border-gray-200 bg-gray-50 p-5">
              <div className="mb-2 text-12 font-semibold uppercase tracking-caps text-gray-500">By stage</div>
              <ul className="m-0 flex list-none flex-col p-0">
                {stages.map((stage) => (
                  <li key={stage.name}>
                    <Link
                      href={stage.href}
                      onClick={onNavigate}
                      className="flex min-h-13 items-center justify-between border-b border-gray-200 text-navy no-underline hover:text-brand-700"
                    >
                      <span>
                        <span className="block text-15 font-semibold">{stage.name}</span>
                        <span className="block text-13 text-gray-500">{stage.description}</span>
                      </span>
                      <ArrowRight aria-hidden="true" size={16} strokeWidth={1.75} className="text-brand" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
