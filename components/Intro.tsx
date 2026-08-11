"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function Intro() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".intro-line",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
      gsap.fromTo(
        ".intro-vline",
        { scaleY: 0 },
        {
          scaleY: 1,
          duration: 1,
          transformOrigin: "top",
          ease: "power3.out",
          scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-charcoal container-px py-28 md:py-40">
      <div className="grid md:grid-cols-2 gap-12 md:gap-24">
        <div>
          <p className="section-label mb-6 intro-line">Welcome to The Orange Tree</p>
          <h2 className="display-heading text-cream text-4xl md:text-6xl uppercase">
            <span className="block intro-line">Good Food.</span>
            <span className="block intro-line">Good Fire.</span>
            <span className="block intro-line text-orange">Good Company.</span>
          </h2>
        </div>
        <div className="flex gap-8">
          <div className="intro-vline w-[2px] bg-orange hidden md:block" />
          <p className="intro-line font-sans text-cream/70 text-lg md:text-xl leading-relaxed self-center">
            At The Orange Tree Bar &amp; Grill, the kitchen is driven by fire,
            flavor and fresh ingredients. From beautifully charred grills to
            indulgent plates and handcrafted cocktails, every detail is
            designed around one thing — a great night out.
          </p>
        </div>
      </div>
    </section>
  );
}
