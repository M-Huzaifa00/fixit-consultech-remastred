import { Camera } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import { cn } from "@/lib/cn";
import type { PhotoScene } from "@/types";

const scenesWithoutFigure: PhotoScene[] = ["property", "architecture"];

type PhotoCaption = {
  name: string;
  title: string;
  note?: string;
};

type PhotoSlotProps = {
  /** Describes the shot. Used as alt text for real photos and as the placeholder label. */
  label: string;
  scene?: PhotoScene;
  src?: StaticImageData;
  /** Tailwind aspect-ratio class, e.g. "aspect-[4/3]". Ignored when `fill`. */
  ratio?: string;
  /** Fill the nearest positioned parent instead of keeping an aspect ratio. */
  fill?: boolean;
  kind?: string;
  chip?: boolean;
  caption?: PhotoCaption;
  captionClassName?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/**
 * Art-directed photo slot. With `src` it renders the real image; without one it
 * draws a scene placeholder labelled with the shot to be taken.
 */
export function PhotoSlot({
  label,
  scene = "office",
  src,
  ratio = "aspect-[4/3]",
  fill,
  kind = "Photo",
  chip = true,
  caption,
  captionClassName,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  className,
}: PhotoSlotProps) {
  const isPlaceholder = !src;

  return (
    <figure
      className={cn(
        "group/photo m-0 overflow-hidden bg-photo",
        fill ? "absolute inset-0 size-full" : cn("relative w-full", ratio),
        `scene-${scene}`,
        className,
      )}
      {...(isPlaceholder ? { role: "img", "aria-label": `${kind} placeholder: ${label}` } : {})}
    >
      <div className="absolute inset-0 transition-transform duration-900 ease-out-soft group-hover/photo:scale-[1.045]">
        {src ? (
          <Image
            src={src}
            alt={label}
            fill
            sizes={sizes}
            priority={priority}
            placeholder="blur"
            className="object-cover object-[50%_22%]"
          />
        ) : (
          <>
            <div aria-hidden="true" className="scene-layer-bg absolute inset-0" />
            <div aria-hidden="true" className="scene-layer-light absolute inset-0" />
            <div aria-hidden="true" className="scene-layer-win absolute inset-x-0 top-0" />
            <div aria-hidden="true" className="scene-layer-floor absolute inset-x-0 bottom-0" />
            {!scenesWithoutFigure.includes(scene) && (
              <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-[78%] w-[62%] -translate-x-1/2">
                <span className="scene-layer-figure absolute left-1/2 top-[6%] aspect-[1/1.15] w-[34%] -translate-x-1/2 rounded-full" />
                <span className="scene-layer-figure absolute inset-x-0 bottom-0 h-[52%] rounded-[48%_48%_0_0/60%_60%_0_0]" />
              </div>
            )}
            {chip && (
              <div aria-hidden="true" className="absolute inset-x-3.5 bottom-3.5 flex">
                <span className="inline-flex max-w-full items-center gap-2 rounded-8 bg-white/90 py-1.5 pl-2 pr-2.5 text-12 leading-135 text-gray-900 shadow-photo-chip">
                  <Camera size={14} strokeWidth={2} className="flex-none text-brand" />
                  <span>
                    <strong className="font-semibold">{kind}</strong> · {label}
                  </span>
                </span>
              </div>
            )}
          </>
        )}
      </div>

      {caption && (
        <>
          <div aria-hidden="true" className="bg-photo-scrim pointer-events-none absolute inset-x-0 bottom-0 h-[46%]" />
          <figcaption
            className={cn(
              "absolute bottom-4 left-4 box-border flex max-w-[calc(100%-2rem)] items-start gap-3 rounded-16 border border-white/16 bg-navy/78 px-4 py-3.5 text-white shadow-tag backdrop-blur-[14px]",
              captionClassName,
            )}
          >
            <span aria-hidden="true" className="bg-tag-bar w-1 flex-none self-stretch rounded-full" />
            <span className="flex min-w-0 flex-col gap-0.75">
              <span className="font-display text-17 font-semibold leading-125 tracking-subtle">{caption.name}</span>
              <span className="text-12 font-semibold uppercase leading-140 tracking-wide text-sky-400">{caption.title}</span>
              {caption.note && <span className="mt-0.75 text-13 leading-150 text-fog-100">{caption.note}</span>}
            </span>
          </figcaption>
        </>
      )}
    </figure>
  );
}
