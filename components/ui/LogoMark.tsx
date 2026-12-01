type LogoMarkProps = {
  size?: number;
  className?: string;
  /** Provide a label when the mark is the only identifier; otherwise it is decorative. */
  label?: string;
};

/** The square FixIT "X" mark used inside the product mock-ups. */
export function LogoMark({ size = 26, className, label }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <rect width="64" height="64" rx="15" className="fill-white" />
      <path d="M15 0H22L34.5 32L22 64H15A15 15 0 0 1 0 49V15A15 15 0 0 1 15 0Z" className="fill-logo-red" />
      <path d="M30 0H49A15 15 0 0 1 64 15V49A15 15 0 0 1 49 64H30L42.5 32Z" className="fill-logo-blue" />
      <path d="M33.9 32L48.24 12H57.46L43.1 32L57.46 52H48.24Z" className="fill-white" />
    </svg>
  );
}
