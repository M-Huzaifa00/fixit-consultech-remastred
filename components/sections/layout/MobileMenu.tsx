"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { industryMenu, primaryLinks, serviceMenu, stages } from "@/data/navigation";
import { IconTile } from "@/components/ui/IconTile";
import { Logo } from "@/components/ui/Logo";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { useDialog, useIsClient } from "@/lib/use-dialog";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

type Section = "services" | "industries" | "none";

const topLinks = [...primaryLinks.before, ...primaryLinks.after];

/** Full-screen navigation for phones and tablets (below 1024px). */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const isClient = useIsClient();
  const [section, setSection] = useState<Section>("services");
  useDialog(panelRef, open, onClose);

  if (!isClient) return null;

  const toggle = (next: Exclude<Section, "none">) => setSection((current) => (current === next ? "none" : next));

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-60 flex flex-col bg-white font-sans text-navy lg:hidden"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="flex h-18 flex-none items-center justify-between border-b border-gray-200 px-4">
            <Link href={routes.home} onClick={onClose} aria-label="FixIT Consul-Tech home" className="inline-flex min-h-11 items-center">
              <Logo height={40} />
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center rounded-10 border border-gray-200 bg-white text-navy"
            >
              <X aria-hidden="true" size={20} strokeWidth={1.75} />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 pt-2 pb-6">
            <AccordionGroup
              label="Services"
              open={section === "services"}
              onToggle={() => toggle("services")}
              controls="mobile-services"
            >
              <ul id="mobile-services" className="m-0 mb-3 list-none p-0">
                {serviceMenu.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex min-h-13 items-center gap-3 text-15 text-gray-700 no-underline"
                    >
                      <IconTile icon={item.icon} size="custom" className="size-9 rounded-10" iconSize={18} strokeWidth={1.5} />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </AccordionGroup>

            <AccordionGroup
              label="Industries"
              open={section === "industries"}
              onToggle={() => toggle("industries")}
              controls="mobile-industries"
            >
              <ul id="mobile-industries" className="m-0 mb-3 list-none p-0">
                {industryMenu.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={onClose}
                      className="flex min-h-13 items-center gap-3 text-15 text-gray-700 no-underline"
                    >
                      <IconTile icon={item.icon} size="custom" className="size-9 rounded-10" iconSize={18} strokeWidth={1.5} />
                      {item.name}
                    </Link>
                  </li>
                ))}
                {stages.map((stage) => (
                  <li key={stage.name}>
                    <Link href={stage.href} onClick={onClose} className="flex min-h-12 items-center text-15 text-gray-700 no-underline">
                      {stage.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </AccordionGroup>

            {topLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={onClose}
                className="flex min-h-14 items-center border-b border-gray-200 text-17 font-semibold text-navy no-underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-none flex-col gap-2 border-t border-gray-200 bg-white p-4 shadow-sheet">
            <Link
              href={routes.consultation}
              onClick={onClose}
              className="flex min-h-13 items-center justify-center rounded-12 bg-brand font-semibold text-white no-underline hover:bg-brand-700"
            >
              Book free consultation
            </Link>
            <a href="#" className="flex min-h-12 items-center justify-center font-semibold text-gray-700 no-underline">
              Sign in
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

type AccordionGroupProps = {
  label: string;
  open: boolean;
  onToggle: () => void;
  controls: string;
  children: ReactNode;
};

function AccordionGroup({ label, open, onToggle, controls, children }: AccordionGroupProps) {
  return (
    <div className="border-b border-gray-200">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={controls}
        onClick={onToggle}
        className="flex min-h-14 w-full items-center justify-between border-none bg-transparent p-0 text-left text-17 font-semibold text-navy"
      >
        {label}
        <ChevronDown
          aria-hidden="true"
          size={18}
          strokeWidth={2}
          className={cn("transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open && children}
    </div>
  );
}
