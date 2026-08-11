"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-in",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={ref} className="bg-charcoal py-28 md:py-36 container-px text-center">
      <p className="about-in section-label mb-6">Est. 2026 — Mukeshdev Restaurant</p>
      <h2 className="about-in display-heading text-cream text-5xl md:text-8xl uppercase max-w-4xl mx-auto">
        Built Around
        <br />
        <span className="text-orange">The Table.</span>
      </h2>
      <p className="about-in font-sans text-cream/65 text-lg max-w-xl mx-auto mt-8 leading-relaxed">
        The Orange Tree Bar &amp; Grill was created for people who believe
        food is better when shared, drinks taste better after sunset, and
        the best memories usually happen around a table.
      </p>
      <p className="about-in font-serif italic text-cream/50 text-xl mt-10">
        “Made with fire &amp; feeling.”
      </p>
    </section>
  );
}
