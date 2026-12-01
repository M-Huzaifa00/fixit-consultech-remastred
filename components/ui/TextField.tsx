import { CircleAlert } from "lucide-react";
import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: string;
  /** Shown after the label in a lighter weight, e.g. "(optional)". */
  hint?: string;
  error?: string;
};

/** Labelled input with inline error message, wired up with aria-invalid/aria-describedby. */
export function TextField({ id, label, hint, error, className, ...inputProps }: TextFieldProps) {
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-14 font-semibold text-ink">
        {label}
        {hint && <span className="font-normal text-slate-500"> {hint}</span>}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "box-border min-h-12 w-full rounded-10 bg-white px-3.5 text-16 text-ink placeholder:text-slate-400",
          error ? "border-[1.5px] border-red-600" : "border border-slate-300",
          className,
        )}
        {...inputProps}
      />
      {error && <FieldError id={errorId}>{error}</FieldError>}
    </div>
  );
}

export function FieldError({ id, children, className }: { id: string; children: string; className?: string }) {
  return (
    <p id={id} className={cn("mt-1.5 mb-0 flex items-center gap-1.5 text-13 text-red-700", className)}>
      <CircleAlert aria-hidden="true" size={14} strokeWidth={2} className="flex-none" />
      {children}
    </p>
  );
}
