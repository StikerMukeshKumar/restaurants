"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import { gsap } from "@/lib/gsap";

export default function Hero({ ready }: { ready: boolean }) {
  const imgRef = useRef<HTMLDivElement>(null);
  const line1 = useRef<HTMLSpanElement>(null);
  const line2 = useRef<HTMLSpanElement>(null);
  const line3 = useRef<HTMLSpanElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const kickerRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!ready) return;
    const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

    tl.fromTo(imgRef.current, { scale: 1.15, opacity: 0 }, { scale: 1, opacity: 1, duration: 1.6 })
      .fromTo(kickerRef.current, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 }, "-=1.1")
      .fromTo([line1.current, line2.current, line3.current], { yPercent: 120 }, { yPercent: 0, duration: 1, stagger: 0.12 }, "-=0.5")
      .fromTo(subRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
      .fromTo(ctaRef.current, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8 }, "-=0.5")
      .fromTo(scrollRef.current, { opacity: 0 }, { opacity: 1, duration: 0.6 }, "-=0.3");

    gsap.to(scrollRef.current, {
      y: 10,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: 2.5,
    });
  }, [ready]);

  return (
    <section className="relative h-screen w-full overflow-hidden flex flex-col justify-end">
      <div ref={imgRef} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1920&auto=format&fit=crop"
          alt="Flame grilled steak with warm amber lighting"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/60 to-charcoal/20" />
        <div className="absolute inset-0 bg-charcoal/20" />
      </div>

      <div className="relative z-10 container-px pb-16 md:pb-24">
        <p ref={kickerRef} className="section-label mb-6">
          The Orange Tree Bar &amp; Grill
        </p>

        <h1 className="display-heading text-cream text-[16vw] md:text-[9vw] lg:text-[7.5vw] uppercase">
          <span className="block reveal-mask">
            <span ref={line1} className="block">Fire</span>
          </span>
          <span className="block reveal-mask">
            <span ref={line2} className="block text-orange">Meets</span>
          </span>
          <span className="block reveal-mask">
            <span ref={line3} className="block">Flavor.</span>
          </span>
        </h1>

        <div className="mt-8 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <p ref={subRef} className="max-w-md font-sans text-cream/75 text-base md:text-lg leading-relaxed">
            An unapologetic bar &amp; grill where bold plates, crafted cocktails
            and unforgettable nights come together.
          </p>

          <div ref={ctaRef} className="flex flex-wrap gap-4">
            <a href="#menu" data-cursor="View" className="btn-primary">
              Explore Menu <ArrowUpRight size={16} />
            </a>
            <a href="#contact" data-cursor="Book" className="btn-outline">
              Book a Table
            </a>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between font-sans text-[11px] tracking-[0.25em] uppercase text-cream/50">
          <span>Dining • Bar • Grill</span>
          <div ref={scrollRef} className="flex items-center gap-2">
            Scroll to Taste <ArrowDown size={14} />
          </div>
        </div>
      </div>
    </section>
  );
}
