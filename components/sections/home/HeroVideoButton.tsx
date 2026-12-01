"use client";

import { Play, X } from "lucide-react";
import { useCallback, useState } from "react";
import { Modal } from "@/components/ui/Modal";

type HeroVideoButtonProps = {
  label: string;
};

export function HeroVideoButton({ label }: HeroVideoButtonProps) {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="lift inline-flex min-h-13.5 grow basis-full items-center justify-center gap-2.5 rounded-12 border border-white/20 bg-white/6 pl-3 pr-5 text-16 font-semibold text-white transition-colors hover:bg-white/10 md:grow-0 md:basis-auto"
      >
        <span className="inline-flex size-7.5 items-center justify-center rounded-full bg-white text-navy">
          <Play aria-hidden="true" size={12} fill="currentColor" strokeWidth={0} />
        </span>
        <span>{label}</span>
      </button>

      <Modal open={open} onClose={close} label="How FixIT works video" className="max-w-240">
        <div className="overflow-hidden rounded-20 bg-navy shadow-video">
          <div className="flex items-center justify-between py-3 pl-5 pr-3 text-white">
            <span className="font-semibold">How we work · 2 min</span>
            <button
              type="button"
              onClick={close}
              aria-label="Close video"
              className="inline-flex size-11 items-center justify-center rounded-10 border-none bg-white/10 text-white hover:bg-white/20"
            >
              <X aria-hidden="true" size={18} strokeWidth={2} />
            </button>
          </div>
          <div className="flex aspect-video flex-col items-center justify-center gap-3 bg-navy-700 text-14 text-fog">
            <span className="inline-flex size-18 items-center justify-center rounded-full bg-brand text-white">
              <Play aria-hidden="true" size={26} fill="currentColor" strokeWidth={0} />
            </span>
            [Explainer video embed]
          </div>
        </div>
      </Modal>
    </>
  );
}
