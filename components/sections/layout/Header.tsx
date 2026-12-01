"use client";

import { ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { primaryLinks } from "@/data/navigation";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { AnnouncementBar } from "./AnnouncementBar";
import { MegaMenu } from "./MegaMenu";
import { MobileMenu } from "./MobileMenu";

type OpenMenu = "services" | "industries" | null;

// Slightly tighter spacing between 1024px and 1280px so the full nav fits on one line.
const navLinkClass =
  "inline-flex min-h-11 items-center rounded-8 px-2.5 text-gray-700 no-underline transition-colors hover:bg-gray-50 hover:text-navy xl:px-3";

export function Header() {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const closeMenus = useCallback(() => setOpenMenu(null), []);
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  // Close the mega-menu on outside click or Escape.
  useEffect(() => {
    if (!openMenu) return;
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setOpenMenu(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openMenu]);

  // The mobile menu only exists below 1024px; close it if the viewport grows.
  useEffect(() => {
    if (!mobileOpen) return;
    const query = window.matchMedia("(min-width: 64rem)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMobileOpen(false);
    };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [mobileOpen]);

  const toggle = (menu: Exclude<OpenMenu, null>) => setOpenMenu((current) => (current === menu ? null : menu));

  return (
    <div className="relative z-30 font-sans text-navy">
      <AnnouncementBar />

      <header ref={headerRef} className="relative border-b border-gray-200 bg-white/96 backdrop-blur-[10px] backdrop-saturate-140">
        <div className="mx-auto box-border flex h-18 max-w-wide items-center gap-6 px-gutter-tight lg:gap-3 xl:gap-6">
          <Link href={routes.home} aria-label="FixIT Consul-Tech home" className="inline-flex min-h-11 flex-none items-center">
            <Logo height={40} priority />
          </Link>

          {/* Desktop navigation */}
          <nav aria-label="Primary" className="hidden flex-1 justify-center lg:flex">
            <ul className="m-0 flex list-none items-center gap-0.5 p-0 text-15 font-medium">
              {primaryLinks.before.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={navLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <MenuButton label="Services" open={openMenu === "services"} controls="menu-services" onClick={() => toggle("services")} />
              </li>
              <li>
                <MenuButton
                  label="Industries"
                  open={openMenu === "industries"}
                  controls="menu-industries"
                  onClick={() => toggle("industries")}
                />
              </li>
              {primaryLinks.after.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={navLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="hidden flex-none items-center gap-2 lg:flex">
            <a href="#" className="inline-flex min-h-11 items-center px-2.5 text-15 font-medium text-gray-700 no-underline hover:text-navy xl:px-3.5">
              Sign in
            </a>
            <Link
              href={routes.consultation}
              className="inline-flex min-h-11 items-center rounded-10 bg-brand px-4.5 text-15 font-semibold text-white no-underline transition-colors hover:bg-brand-700"
            >
              Book free consultation
            </Link>
          </div>

          {/* Mobile actions */}
          <div className="ml-auto flex items-center gap-1 lg:hidden">
            <Link
              href={routes.consultation}
              className="inline-flex min-h-11 items-center rounded-10 bg-brand px-3.5 text-14 font-semibold text-white no-underline hover:bg-brand-700"
            >
              Book a call
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="inline-flex size-11 items-center justify-center rounded-10 border border-gray-200 bg-white text-navy"
            >
              <Menu aria-hidden="true" size={20} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        {openMenu && (
          <div className="hidden lg:block">
            <MegaMenu menu={openMenu} id={openMenu === "services" ? "menu-services" : "menu-industries"} onNavigate={closeMenus} />
          </div>
        )}
      </header>

      <MobileMenu open={mobileOpen} onClose={closeMobile} />
    </div>
  );
}

type MenuButtonProps = {
  label: string;
  open: boolean;
  controls: string;
  onClick: () => void;
};

function MenuButton({ label, open, controls, onClick }: MenuButtonProps) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      onClick={onClick}
      className={cn(
        "inline-flex min-h-11 items-center gap-1 rounded-8 border-none pr-2 pl-2.5 font-medium transition-colors xl:pr-2.5 xl:pl-3",
        open ? "bg-sky-50 text-brand-700" : "bg-transparent text-gray-700 hover:bg-gray-50 hover:text-navy",
      )}
    >
      {label}
      <ChevronDown
        aria-hidden="true"
        size={16}
        strokeWidth={2}
        className={cn("transition-transform duration-200", open && "rotate-180")}
      />
    </button>
  );
}
