"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { announcement } from "@/data/navigation";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="bg-navy text-14 text-fog-100">
      <div className="relative mx-auto box-border flex min-h-11 max-w-wide flex-wrap items-center justify-center gap-2.5 py-2 pl-[clamp(1rem,4vw,2rem)] pr-13 text-center">
        <span className="rounded-full bg-brand px-2 py-0.5 text-12 font-bold text-white">{announcement.badge}</span>
        <span>{announcement.text}</span>
        <Link
          href={announcement.cta.href}
          className="font-semibold text-white underline underline-offset-3 hover:text-sky-300"
        >
          {announcement.cta.label}
        </Link>
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss announcement"
          className="absolute right-1.5 top-1/2 inline-flex size-11 -translate-y-1/2 items-center justify-center border-none bg-transparent text-fog hover:text-white"
        >
          <X aria-hidden="true" size={16} strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
