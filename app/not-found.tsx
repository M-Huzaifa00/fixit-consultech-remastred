import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Page not found",
  description: "The page you were looking for doesn’t exist.",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-slate-50 px-6 text-center text-ink">
      <Link href={routes.home} aria-label="FixIT Consul-Tech home">
        <Logo height={40} />
      </Link>
      <p className="m-0 text-12 font-semibold uppercase tracking-eyebrow text-brand">404</p>
      <h1 className="m-0 font-display text-h2 font-semibold leading-110 tracking-snug">We couldn’t find that page.</h1>
      <p className="m-0 max-w-120 text-16 leading-160 text-slate-600">
        It may have moved, or the link may be out of date. Head back home or book a free call with our team.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link
          href={routes.home}
          className="inline-flex min-h-12 items-center rounded-12 bg-brand px-5 font-semibold text-white no-underline hover:bg-brand-700"
        >
          Back to home
        </Link>
        <Link
          href={routes.consultation}
          className="inline-flex min-h-12 items-center rounded-12 border border-slate-300 bg-white px-5 font-semibold text-ink no-underline hover:border-slate-400"
        >
          Book a free consultation
        </Link>
      </div>
    </main>
  );
}
