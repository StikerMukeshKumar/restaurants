"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function FireSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(textRef.current, {
        yPercent: -10,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.fromTo(
        lineRef.current,
        { width: "0%" },
        {
          width: "100%",
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 60%",
            scrub: true,
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative h-[90vh] overflow-hidden">
      <div ref={imgRef} className="absolute inset-0 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1920&auto=format&fit=crop"
          alt="Close up of charcoal grill fire"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/60" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center text-center container-px">
        <div ref={textRef}>
          <h2 className="display-heading text-cream text-5xl md:text-8xl uppercase drop-shadow-[0_0_60px_rgba(232,111,36,0.35)]">
            Cooked
            <br />
            <span className="text-orange">Over Fire.</span>
          </h2>
          <p className="mt-6 font-sans text-cream/70 text-lg">
            Heat gives ingredients character. Smoke gives them soul.
          </p>
          <div ref={lineRef} className="orange-line mx-auto mt-8 max-w-xs" />
        </div>
      </div>
    </section>
  );
}
