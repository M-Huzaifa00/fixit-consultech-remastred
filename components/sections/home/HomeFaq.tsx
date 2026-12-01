"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { homeFaqs } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { SectionIntro } from "@/components/ui/SectionIntro";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import type { FaqItem } from "@/types";

/** Questions are split 4 / 3 across two columns on wide screens, one column below 900px. */
const columns = [
  { offset: 0, items: homeFaqs.slice(0, 4) },
  { offset: 4, items: homeFaqs.slice(4) },
];

type ItemProps = {
  item: FaqItem;
  index: number;
  open: boolean;
  onToggle: () => void;
};

function FaqRow({ item, index, open, onToggle }: ItemProps) {
  const buttonId = `faq-q-${index}`;
  const panelId = `faq-a-${index}`;
  return (
    <div className="border-t border-gray-200">
      <h3 className="m-0">
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className={cn(
            "flex min-h-16 w-full items-center justify-between gap-4 border-none bg-transparent py-4.5 text-left text-17 font-semibold transition-colors",
            open ? "text-brand-700" : "text-gray-900 hover:text-brand-700",
          )}
        >
          {item.question}
          <span
            aria-hidden="true"
            className={cn(
              "inline-flex size-8 flex-none items-center justify-center rounded-full transition-transform duration-250",
              open ? "rotate-180 bg-brand text-white" : "bg-sky-50 text-brand",
            )}
          >
            <ChevronDown size={16} strokeWidth={2} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden"
          >
            <p className="m-0 mr-12 mb-5.5 text-16 leading-165 text-gray-600">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function HomeFaq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-white">
      <Container className="py-section">
        <SectionIntro
          id="faq-heading"
          eyebrow="FAQ"
          title="Questions, answered."
          headingClassName=""
          className="mb-10"
          aside={
            <p className="m-0 text-16 text-gray-600">
              Still unsure?{" "}
              <Link href={routes.consultation} className="font-semibold text-brand underline underline-offset-3">
                Ask us on a free call
              </Link>
              .
            </p>
          }
        />

        <div className="grid grid-cols-1 gap-x-10 split:grid-cols-2">
          {columns.map((column) => (
            <div key={column.offset} className="flex flex-col">
              {column.items.map((item, j) => {
                const i = column.offset + j;
                return (
                  <FaqRow
                    key={item.question}
                    item={item}
                    index={i}
                    open={openIndex === i}
                    onToggle={() => setOpenIndex((current) => (current === i ? -1 : i))}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
