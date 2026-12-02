"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

type PacketNode = {
  name: string;
  x: number;
  y: number;
  kind: "ledger" | "ops";
};

const tone = {
  ledger: "bg-brand",
  ops: "bg-pos",
} as const;

/**
 * Data packets flowing from each tool to the FixIT hub (design: 2.8s loop,
 * staggered 560ms). Each packet sits in a full-size wrapper whose `transform`
 * percentages are relative to the orbit, so the move is GPU-composited instead
 * of animating left/top (which forced a layout every frame).
 */
export function OrbitPackets({ nodes }: { nodes: PacketNode[] }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || typeof root.animate !== "function") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animations = Array.from(root.querySelectorAll<HTMLElement>("[data-packet]")).map((el, i) => {
      const x = Number(el.dataset.x);
      const y = Number(el.dataset.y);
      return el.animate(
        [
          { transform: "translate3d(0, 0, 0)", opacity: 0 },
          { opacity: 1, offset: 0.15 },
          { opacity: 1, offset: 0.8 },
          { transform: `translate3d(${50 - x}%, ${50 - y}%, 0)`, opacity: 0 },
        ],
        { duration: 2800, delay: i * 560, iterations: Infinity, easing: "ease-in-out" },
      );
    });

    // Pause with the rest of the orbit while it is hovered or focused.
    const wrap = root.closest(".pause-on-hover");
    const pause = () => animations.forEach((a) => a.pause());
    const play = () => animations.forEach((a) => a.play());
    wrap?.addEventListener("pointerenter", pause);
    wrap?.addEventListener("pointerleave", play);

    return () => {
      wrap?.removeEventListener("pointerenter", pause);
      wrap?.removeEventListener("pointerleave", play);
      animations.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="absolute inset-0">
      {nodes.map((node) => (
        <div key={node.name} data-packet data-x={node.x} data-y={node.y} className="absolute inset-0 opacity-0 will-change-transform">
          <span
            className={cn("absolute -m-1 size-2 rounded-full shadow-packet", tone[node.kind])}
            style={{ left: `${node.x}%`, top: `${node.y}%` }}
          />
        </div>
      ))}
    </div>
  );
}
