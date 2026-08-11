"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";

export default function Loader({ onDone }: { onDone: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const tl = gsap.timeline({
      onComplete: () => {
        setHidden(true);
        onDone();
      },
    });

    tl.set(lineRef.current, { width: "0%" })
      .to(lineRef.current, { width: "100%", duration: 1.1, ease: "power2.inOut" })
      .to(lineRef.current, { scaleY: 40, transformOrigin: "center", duration: 0.4, ease: "power2.in" }, "-=0.05")
      .to(wrapRef.current, { yPercent: -100, duration: 0.7, ease: "power4.inOut" }, "-=0.15");
  }, [onDone]);

  if (hidden) return null;

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-charcoal"
    >
      <p className="section-label mb-4">Mukeshdev</p>
      <h1 className="display-heading text-cream text-4xl md:text-6xl mb-8">
        The Orange Tree
      </h1>
      <div className="w-48 md:w-64 h-[2px] bg-cream/15 overflow-hidden">
        <div ref={lineRef} className="h-full bg-orange" />
      </div>
    </div>
  );
}
