"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const COCKTAILS = [
  { name: "Orange Old Fashioned", img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=800&auto=format&fit=crop" },
  { name: "Smoked Negroni", img: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?q=80&w=800&auto=format&fit=crop" },
  { name: "Spiced Margarita", img: "https://images.unsplash.com/photo-1546171753-97d7676e4602?q=80&w=800&auto=format&fit=crop" },
  { name: "Midnight Espresso", img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=800&auto=format&fit=crop" },
];

export default function BarSection() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".cocktail-card",
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%" },
        }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="bg-[#151710] py-28 md:py-36 container-px">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
        <div>
          <p className="section-label mb-4">After Dark</p>
          <h2 className="display-heading text-cream text-5xl md:text-7xl uppercase">
            Crafted Cocktails.
            <br />
            Late Nights.
            <br />
            <span className="text-olive">Good Stories.</span>
          </h2>
        </div>
        <a href="#menu" data-cursor="View" className="btn-outline w-fit">
          View Drinks <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {COCKTAILS.map((c) => (
          <div key={c.name} className="cocktail-card group" data-cursor="View">
            <div className="relative h-56 md:h-72 w-full overflow-hidden rounded-sm">
              <Image
                src={c.img}
                alt={c.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            </div>
            <p className="font-serif text-lg text-cream mt-4">{c.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
