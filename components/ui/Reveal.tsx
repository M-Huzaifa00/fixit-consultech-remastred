"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Position among siblings; staggers the entrance by 90ms per item (max 5). */
  index?: number;
};

const ease = [0.2, 0.7, 0.2, 1] as const;

/** Fades content up 24px the first time it scrolls into view. */
export function Reveal({ children, className, index = 0 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.65, delay: Math.min(Math.max(index, 0), 5) * 0.09, ease }}
    >
      {children}
    </motion.div>
  );
}
