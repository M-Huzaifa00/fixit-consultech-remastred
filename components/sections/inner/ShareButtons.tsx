"use client";

import { Check, Link2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const buttonClass =
  "inline-flex min-h-10 items-center gap-1.5 rounded-10 border border-slate-200 bg-white px-3 text-13 font-semibold text-slate-700 no-underline transition-colors hover:border-slate-400";

/** Share on LinkedIn and copy-link actions for articles. */
export function ShareButtons({ path, title }: { path: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    const url = new URL(path, window.location.origin).toString();
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("Copy this link:", url);
    }
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  const share = () => {
    const url = encodeURIComponent(new URL(path, window.location.origin).toString());
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="flex gap-2">
      <button type="button" onClick={share} className={buttonClass} aria-label={`Share “${title}” on LinkedIn`}>
        Share on LinkedIn
      </button>
      <button type="button" onClick={copy} className={buttonClass}>
        {copied ? <Check aria-hidden="true" size={14} strokeWidth={2.4} className="text-emerald-700" /> : <Link2 aria-hidden="true" size={14} strokeWidth={2} />}
        <span aria-live="polite">{copied ? "Link copied" : "Copy link"}</span>
      </button>
    </div>
  );
}
