import Image from "next/image";
import logoColor from "@/public/images/logo.png";
import logoWhite from "@/public/images/logo-white.png";
import { cn } from "@/lib/cn";

type LogoProps = {
  variant?: "color" | "white";
  /** Rendered height in px; width follows the 688×240 aspect ratio. */
  height?: number;
  priority?: boolean;
  className?: string;
};

export function Logo({ variant = "color", height = 40, priority, className }: LogoProps) {
  const src = variant === "white" ? logoWhite : logoColor;
  const width = Math.round((src.width / src.height) * height);
  return (
    <Image
      src={src}
      alt="FixIT Consul-Tech"
      width={width}
      height={height}
      priority={priority}
      className={cn("block", className)}
      // Pin both dimensions to the integer attributes. `width: auto` renders a fractional
      // width (e.g. 114.67px) that Next.js reads as "width modified" and warns about.
      style={{ width, height }}
    />
  );
}
