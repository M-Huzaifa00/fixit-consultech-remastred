"use client";

import { ArrowRight, Check, CircleCheck, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { companySizes, nextSteps, revenueBands, serviceOptions } from "@/data/consultation";
import { FieldError, TextField } from "@/components/ui/TextField";
import { cn } from "@/lib/cn";
import { routes } from "@/lib/routes";
import { isBlank, isValidEmail } from "@/lib/validation";
import { BookingCalendar, formatBooking, type Booking } from "./BookingCalendar";

type Step = "about" | "company" | "schedule";

type Values = {
  name: string;
  email: string;
  company: string;
  size: string;
  revenue: string;
  services: string[];
  phone: string;
  website: string;
};

const empty: Values = { name: "", email: "", company: "", size: "", revenue: "", services: [], phone: "", website: "" };

const stepMeta: Record<Step, { label: string; hint: string; progress: number; primary: string; note: string }> = {
  about: { label: "Step 1 of 2", hint: "About you", progress: 33, primary: "Continue", note: "We reply within 1 business day." },
  company: { label: "Step 2 of 2", hint: "Your company", progress: 66, primary: "Book my free consultation", note: "Takes about a minute." },
  schedule: { label: "Last step", hint: "Choose a time", progress: 100, primary: "Confirm", note: "You can reschedule from the invite." },
};

function chipClass(on: boolean) {
  return cn(
    "relative inline-flex min-h-11 cursor-pointer items-center gap-2 text-14 font-semibold transition-colors has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-brand",
    on ? "border-[1.5px] border-indigo-600 bg-indigo-50 text-indigo-800" : "border border-slate-300 bg-white text-slate-700 hover:border-slate-400",
  );
}

export function ConsultationForm() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("about");
  const [values, setValues] = useState<Values>(empty);
  const [tried, setTried] = useState(false);
  const [booking, setBooking] = useState<Booking>({ monthIndex: 0, day: 2, slot: "10:30 AM" });
  const [booked, setBooked] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const isFirstStep = useRef(true);

  const close = useCallback(() => {
    const cameFromSite = document.referrer.startsWith(window.location.origin);
    if (cameFromSite && window.history.length > 1) router.back();
    else router.push(routes.home);
  }, [router]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);

  // Move focus to the new step's heading so screen-reader users hear the change.
  useEffect(() => {
    if (isFirstStep.current) {
      isFirstStep.current = false;
      return;
    }
    headingRef.current?.focus();
  }, [step]);

  const set = <K extends keyof Values>(key: K, value: Values[K]) => setValues((v) => ({ ...v, [key]: value }));

  const errors = {
    name: tried && step === "about" && isBlank(values.name) ? "Enter your name so we know who we’re meeting." : undefined,
    email: tried && step === "about" && !isValidEmail(values.email) ? "Enter a valid email, like name@company.com." : undefined,
    company: tried && step === "about" && isBlank(values.company) ? "Enter your company name." : undefined,
    services: tried && step === "company" && values.services.length === 0 ? "Choose at least one service so we can prepare." : undefined,
  };

  const focusFirstError = () => {
    window.requestAnimationFrame(() => {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"], [data-error="true"] input')?.focus();
    });
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (step === "about") {
      if (isBlank(values.name) || !isValidEmail(values.email) || isBlank(values.company)) {
        setTried(true);
        focusFirstError();
        return;
      }
      setTried(false);
      setStep("company");
    } else if (step === "company") {
      if (values.services.length === 0) {
        setTried(true);
        focusFirstError();
        return;
      }
      setTried(false);
      setStep("schedule");
    } else if (booking.slot) {
      setBooked(true);
    }
  };

  const meta = stepMeta[step];
  const firstName = values.name.trim().split(/\s+/)[0] || "there";
  const primaryLabel =
    step === "schedule" ? (booked ? "Booked: invite sent" : booking.slot ? `Confirm ${booking.slot}` : "Pick a time") : meta.primary;
  const doneSteps = step === "schedule" ? 1 : 0;
  const titleClass = "m-0 font-display text-26 font-semibold leading-115 tracking-snug text-ink md:text-30";

  return (
    <div className="relative h-dvh overflow-hidden bg-white font-sans text-ink md:bg-ink">
      {/* Dimmed page behind the dialog (desktop) */}
      <div aria-hidden="true" className="absolute inset-0 hidden bg-slate-50 px-16 md:block">
        <div className="flex h-18 items-center gap-6 border-b border-slate-200">
          <span className="h-5 w-37.5 rounded-6 bg-slate-300" />
          <span className="flex-1" />
          <span className="h-3 w-95 rounded-6 bg-slate-200" />
          <span className="h-10 w-42.5 rounded-10 bg-indigo-300" />
        </div>
        <div className="flex gap-16 pt-24">
          <div className="flex flex-1 flex-col gap-4.5">
            <span className="h-14 w-4/5 rounded-10 bg-slate-300" />
            <span className="h-14 w-3/5 rounded-10 bg-slate-300" />
            <span className="h-4 w-[70%] rounded-6 bg-slate-200" />
            <span className="mt-3 h-13 w-55 rounded-12 bg-indigo-300" />
          </div>
          <div className="h-105 flex-1 rounded-20 border border-slate-200 bg-white" />
        </div>
      </div>
      <div aria-hidden="true" className="absolute inset-0 hidden bg-ink/62 backdrop-blur-[3px] md:block" />

      <div className="absolute inset-0 flex items-center justify-center md:p-10">
        <div className="flex size-full max-h-full overflow-hidden bg-white md:h-180 md:w-[min(1080px,100%)] md:rounded-24 md:shadow-modal">
          <form ref={formRef} noValidate onSubmit={onSubmit} aria-labelledby="cf-title" className="flex min-w-0 flex-[1.35_1_0] flex-col">
            {/* Progress */}
            <div className="flex flex-none items-center gap-4 border-b border-slate-100 px-4 py-3 md:px-8 md:py-5">
              <div className="min-w-0 flex-1">
                <div className="flex justify-between text-13 font-semibold text-slate-600">
                  <span>{meta.label}</span>
                  <span className="font-medium text-slate-500">{meta.hint}</span>
                </div>
                <div
                  role="progressbar"
                  aria-label="Form progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={meta.progress}
                  className="mt-2 flex gap-1.5"
                >
                  <span className="h-1 flex-1 rounded-full bg-indigo-600" />
                  <span className={cn("h-1 flex-1 rounded-full", step === "about" ? "bg-slate-200" : "bg-indigo-600")} />
                  <span className={cn("h-1 flex-1 rounded-full", step === "schedule" ? "bg-indigo-600" : "bg-slate-200")} />
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="inline-flex size-11 flex-none items-center justify-center rounded-10 border border-slate-200 bg-white text-slate-700 hover:border-slate-400"
              >
                <X aria-hidden="true" size={18} strokeWidth={2} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-4 py-6 md:p-8">
              {step === "about" && (
                <>
                  <h1 id="cf-title" ref={headingRef} tabIndex={-1} className={cn(titleClass, "outline-none")}>
                    Book your free consultation
                  </h1>
                  <p className="m-0 mt-2 mb-7 text-16 text-slate-600">30 minutes with a FixIT finance expert. No obligation.</p>
                  <div className="flex flex-col gap-4.5">
                    <TextField
                      id="cf-name"
                      label="Full name"
                      autoComplete="name"
                      placeholder="Jordan Lee"
                      value={values.name}
                      onChange={(e) => set("name", e.target.value)}
                      error={errors.name}
                      required
                    />
                    <TextField
                      id="cf-email"
                      label="Work email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={values.email}
                      onChange={(e) => set("email", e.target.value)}
                      error={errors.email}
                      required
                    />
                    <TextField
                      id="cf-company"
                      label="Company name"
                      autoComplete="organization"
                      placeholder="Northwind Labs"
                      value={values.company}
                      onChange={(e) => set("company", e.target.value)}
                      error={errors.company}
                      required
                    />
                  </div>
                </>
              )}

              {step === "company" && (
                <>
                  <h1 id="cf-title" ref={headingRef} tabIndex={-1} className={cn(titleClass, "outline-none")}>
                    Tell us about {values.company.trim() || "your company"}
                  </h1>
                  <p className="m-0 mt-2 mb-6 text-16 text-slate-600">So the right expert joins your call.</p>
                  <div className="flex flex-col gap-5.5">
                    <fieldset className="m-0 border-none p-0">
                      <legend className="mb-2 p-0 text-14 font-semibold">Company size</legend>
                      <div className="flex flex-wrap gap-2">
                        {companySizes.map((size) => (
                          <label key={size} className={cn(chipClass(values.size === size), "rounded-full px-4")}>
                            <input
                              type="radio"
                              name="cf-size"
                              value={size}
                              checked={values.size === size}
                              onChange={() => set("size", size)}
                              className="sr-only"
                            />
                            {size}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset className="m-0 border-none p-0">
                      <legend className="mb-2 p-0 text-14 font-semibold">Annual revenue</legend>
                      <div className="flex flex-wrap gap-2">
                        {revenueBands.map((band) => (
                          <label key={band} className={cn(chipClass(values.revenue === band), "rounded-full px-4 tabular-nums")}>
                            <input
                              type="radio"
                              name="cf-revenue"
                              value={band}
                              checked={values.revenue === band}
                              onChange={() => set("revenue", band)}
                              className="sr-only"
                            />
                            {band}
                          </label>
                        ))}
                      </div>
                    </fieldset>
                    <fieldset
                      className="m-0 border-none p-0"
                      aria-describedby={errors.services ? "cf-services-error" : undefined}
                      data-error={errors.services ? "true" : undefined}
                    >
                      <legend className="mb-2 p-0 text-14 font-semibold">
                        Services needed <span className="font-normal text-slate-500">· choose all that apply</span>
                      </legend>
                      <div
                        className={cn(
                          "flex flex-wrap gap-2 rounded-14",
                          errors.services ? "border-[1.5px] border-red-600 p-2.5" : "border border-transparent",
                        )}
                      >
                        {serviceOptions.map((service) => {
                          const on = values.services.includes(service);
                          return (
                            <label key={service} className={cn(chipClass(on), "rounded-12 px-3.5")}>
                              <input
                                type="checkbox"
                                checked={on}
                                onChange={() =>
                                  set("services", on ? values.services.filter((s) => s !== service) : [...values.services, service])
                                }
                                className="sr-only"
                              />
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "box-border inline-flex size-4.5 items-center justify-center rounded-5 text-white",
                                  on ? "bg-indigo-600" : "border-[1.5px] border-slate-400 bg-white",
                                )}
                              >
                                <Check size={12} strokeWidth={3} />
                              </span>
                              {service}
                            </label>
                          );
                        })}
                      </div>
                      {errors.services && (
                        <FieldError id="cf-services-error" className="mt-2">
                          {errors.services}
                        </FieldError>
                      )}
                    </fieldset>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      <TextField
                        id="cf-phone"
                        label="Phone"
                        hint="(optional)"
                        type="tel"
                        autoComplete="tel"
                        placeholder="(555) 010-0000"
                        value={values.phone}
                        onChange={(e) => set("phone", e.target.value)}
                      />
                      <TextField
                        id="cf-web"
                        label="Website"
                        hint="(optional)"
                        type="url"
                        autoComplete="url"
                        placeholder="company.com"
                        value={values.website}
                        onChange={(e) => set("website", e.target.value)}
                      />
                    </div>
                  </div>
                </>
              )}

              {step === "schedule" && (
                <>
                  <div className="flex items-center gap-2.5 text-14 font-semibold text-emerald-700">
                    <span aria-hidden="true" className="inline-flex size-7 items-center justify-center rounded-full bg-emerald-50">
                      <Check size={16} strokeWidth={2.4} />
                    </span>
                    Request received
                  </div>
                  <h1 id="cf-title" ref={headingRef} tabIndex={-1} className={cn(titleClass, "mt-3 outline-none")}>
                    You’re in, {firstName}. Pick a time.
                  </h1>
                  <p className="m-0 mt-2 mb-5 text-16 text-slate-600">Choose a 30-minute slot that suits you. We’ll send a calendar invite.</p>
                  <BookingCalendar value={booking} onChange={setBooking} disabled={booked} />
                  {booked && (
                    <p role="status" className="m-0 mt-4 flex items-center gap-2 rounded-12 bg-emerald-50 px-4 py-3 text-15 font-medium text-emerald-700">
                      <CircleCheck aria-hidden="true" size={18} strokeWidth={2} className="flex-none" />
                      Booked for {formatBooking(booking)} at {booking.slot}. A calendar invite is on its way to {values.email}.
                    </p>
                  )}
                </>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-none flex-wrap items-center gap-3 border-t border-slate-100 bg-white px-4 pt-3 pb-5 md:px-8 md:py-4.5">
              {step === "company" && (
                <button
                  type="button"
                  onClick={() => {
                    setTried(false);
                    setStep("about");
                  }}
                  className="min-h-13 rounded-12 border border-slate-300 bg-white px-4.5 font-semibold text-ink hover:border-slate-400"
                >
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={booked || (step === "schedule" && !booking.slot)}
                className="inline-flex min-h-13 flex-[1_1_auto] items-center justify-center gap-2 rounded-12 border-none bg-indigo-600 px-6 text-16 font-semibold text-white transition-colors hover:bg-indigo-700 disabled:cursor-default disabled:opacity-70 md:flex-none"
              >
                {primaryLabel}
                {!booked && <ArrowRight aria-hidden="true" size={18} strokeWidth={1.75} />}
              </button>
              <span className="basis-full text-13 text-slate-500 md:flex-[1_1_auto] md:basis-auto">{meta.note}</span>
            </div>
          </form>

          {/* Reassurance panel (desktop) */}
          <aside
            aria-label="What happens next"
            className="hidden min-w-0 flex-[1_1_0] flex-col gap-7 overflow-y-auto border-l border-slate-200 bg-slate-50 px-8 py-9 md:flex"
          >
            <div>
              <h2 className="m-0 mb-4 text-13 font-semibold uppercase tracking-caps text-indigo-700">What happens next</h2>
              <ol className="m-0 flex list-none flex-col gap-4 p-0">
                {nextSteps.map((item, i) => {
                  const done = i < doneSteps;
                  return (
                    <li key={item.title} className="flex gap-3">
                      <span
                        className={cn(
                          "box-border inline-flex size-7 flex-none items-center justify-center rounded-full border-[1.5px] border-indigo-600 text-13 font-bold",
                          done ? "bg-indigo-600 text-white" : "bg-white text-indigo-700",
                        )}
                      >
                        {done ? <Check aria-label="Done" size={14} strokeWidth={3} /> : i + 1}
                      </span>
                      <span>
                        <span className="block text-15 font-semibold">{item.title}</span>
                        <span className="mt-0.5 block text-14 leading-150 text-slate-600">{item.body}</span>
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
            <figure className="m-0 rounded-16 border border-slate-200 bg-white p-5">
              <blockquote className="m-0 text-15 leading-160 text-slate-700">
                “[Approved quote from Olena Lisiana on FixIT’s professionalism and communication.]”
              </blockquote>
              <figcaption className="mt-3.5 flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="inline-flex size-9 items-center justify-center rounded-full bg-indigo-100 text-12 font-bold text-indigo-800"
                >
                  OL
                </span>
                <span className="text-13">
                  <strong className="block">Olena Lisiana</strong>
                  <span className="text-slate-500">Director of Finance, Cast AI</span>
                </span>
              </figcaption>
            </figure>
            <div className="mt-auto flex gap-2.5">
              {["Capterra", "GetApp"].map((platform) => (
                <div key={platform} className="flex-1 rounded-12 border border-slate-200 bg-white p-3 text-center">
                  <div className="text-18 font-bold">
                    5.0{" "}
                    <span aria-hidden="true" className="text-13 text-star">
                      ★★★★★
                    </span>
                  </div>
                  <div className="text-12 text-slate-500">{platform}</div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
