"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Phone } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

export default function ReservationCTA() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cta-in",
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
    <section id="contact" ref={ref} className="relative py-32 md:py-44 overflow-hidden text-center">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1920&auto=format&fit=crop"
          alt="Dark restaurant interior with warm orange lights"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/85" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange/20 blur-[140px] rounded-full" />
      </div>

      <div className="relative container-px">
        <h2 className="cta-in display-heading text-cream text-5xl md:text-8xl uppercase">
          Your Table
          <br />
          <span className="text-orange">Is Waiting.</span>
        </h2>
        <p className="cta-in font-sans text-cream/70 text-lg mt-6">
          Come hungry. Stay for the atmosphere.
        </p>
        <div className="cta-in mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href="mailto:hello@theorangetree.com" data-cursor="Book" className="btn-primary">
            Book a Table <ArrowUpRight size={16} />
          </a>
          <a href="tel:+15551234567" data-cursor="Call" className="btn-outline">
            <Phone size={16} /> Call the Restaurant
          </a>
        </div>
      </div>
    </section>
  );
}
