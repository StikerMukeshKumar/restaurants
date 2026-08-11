"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const IMAGES = [
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop", cls: "md:row-span-2 h-72 md:h-full" },
  { src: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800&auto=format&fit=crop", cls: "h-56" },
  { src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800&auto=format&fit=crop", cls: "h-56" },
  { src: "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=800&auto=format&fit=crop", cls: "h-56" },
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop", cls: "h-56" },
  { src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop", cls: "h-56" },
  { src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=800&auto=format&fit=crop", cls: "h-56" },
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".gallery-img").forEach((el, i) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0 0 0)" },
          {
            clipPath: "inset(0% 0 0 0)",
            duration: 1,
            delay: (i % 3) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 90%" },
          }
        );
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="gallery" ref={ref} className="bg-charcoal py-28 md:py-36 container-px">
      <p className="section-label mb-4">More Than a Meal</p>
      <h2 className="display-heading text-cream text-5xl md:text-7xl uppercase mb-14">
        Built Around
        <br />
        <span className="text-orange">The Table.</span>
      </h2>

      <div className="grid md:grid-cols-3 gap-4 md:auto-rows-[180px]">
        {IMAGES.map((img, i) => (
          <div key={i} className={`gallery-img relative overflow-hidden rounded-sm ${img.cls}`}>
            <Image src={img.src} alt="Restaurant atmosphere" fill className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
