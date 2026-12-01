"use client";

import { CircleAlert, CircleCheck } from "lucide-react";
import { useId, useState, type FormEvent } from "react";
import { cn } from "@/lib/cn";
import { isValidEmail } from "@/lib/validation";

type NewsletterFormProps = {
  /** "dark" = footer on navy, "light" = indigo band on the Resources page. */
  variant: "dark" | "light";
};

const copy = {
  dark: {
    title: "Finance tips for founders, monthly.",
    body: "Tax deadlines, closing checklists and runway playbooks. No spam.",
  },
  light: {
    title: "Finance tips for founders, monthly.",
    body: "Deadlines, checklists and runway playbooks in your inbox. No spam.",
  },
};

export function NewsletterForm({ variant }: NewsletterFormProps) {
  const id = useId();
  const inputId = `${id}-email`;
  const errorId = `${id}-error`;
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);
  const dark = variant === "dark";

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      setError("Enter a valid email, like name@company.com.");
      return;
    }
    setError(null);
    setSubscribed(true);
  };

  const status = subscribed ? (
    <p
      role="status"
      className={cn("m-0 mt-1 flex items-center gap-2 text-15 font-medium", dark ? "text-mint" : "text-emerald-700")}
    >
      <CircleCheck aria-hidden="true" size={18} strokeWidth={2} />
      You’re subscribed. Look out for the next issue in your inbox.
    </p>
  ) : null;

  const fields = !subscribed && (
    <div className="flex flex-wrap gap-2">
      <input
        id={inputId}
        type="email"
        name="email"
        value={email}
        onChange={(event) => {
          setEmail(event.target.value);
          if (error) setError(null);
        }}
        placeholder="you@company.com"
        autoComplete="email"
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "box-border min-w-0",
          dark
            ? "min-h-12 flex-[1_1_200px] rounded-10 border bg-white/4 px-3.5 text-15 text-white placeholder:text-gray-400"
            : "min-h-13 flex-[1_1_220px] rounded-12 bg-white px-3.5 text-16 text-ink placeholder:text-slate-400",
          dark && (error ? "border-star-300" : "border-white/16"),
          !dark && (error ? "border-[1.5px] border-red-600" : "border border-indigo-200"),
        )}
      />
      <button
        type="submit"
        className={cn(
          "flex-none border-none font-semibold transition-colors",
          dark
            ? "min-h-12 rounded-10 bg-white px-4.5 text-navy hover:bg-sky-50"
            : "min-h-13 rounded-12 bg-indigo-600 px-5.5 text-white hover:bg-indigo-700",
        )}
      >
        Subscribe
      </button>
    </div>
  );

  const errorMessage = error && (
    <p id={errorId} className={cn("m-0 flex items-center gap-1.5 text-13", dark ? "text-fog-100" : "text-red-700")}>
      <CircleAlert aria-hidden="true" size={14} strokeWidth={2} className={dark ? "text-star-300" : undefined} />
      {error}
    </p>
  );

  if (dark) {
    return (
      <form noValidate onSubmit={onSubmit} className="flex max-w-115 flex-[1_1_340px] flex-col gap-2.5">
        <label htmlFor={inputId} className="font-display text-18 font-semibold text-white">
          {copy.dark.title}
        </label>
        <p className="m-0 text-14 text-gray-400">{copy.dark.body}</p>
        <div className="mt-1 flex flex-col gap-2">
          {fields}
          {errorMessage}
          {status}
        </div>
      </form>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex flex-wrap items-center justify-between gap-6 rounded-24 bg-indigo-50 p-[clamp(1.75rem,5vw,3rem)]"
    >
      <div className="max-w-140">
        <h2 className="m-0 font-display text-h2-news font-semibold leading-115 tracking-snug text-ink">
          <label htmlFor={inputId}>{copy.light.title}</label>
        </h2>
        <p className="m-0 mt-2 text-16 leading-160 text-slate-600">{copy.light.body}</p>
      </div>
      <div className="flex flex-[0_1_440px] flex-col gap-2">
        {fields}
        {errorMessage}
        {status}
      </div>
    </form>
  );
}
