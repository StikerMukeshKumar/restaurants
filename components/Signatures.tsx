"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const DISHES = [
  {
    num: "01",
    name: "The Orange Tree Steak",
    desc: "Char-grilled premium cut, roasted garlic butter, seasonal greens.",
    img: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=1400&auto=format&fit=crop",
  },
  {
    num: "02",
    name: "Smoked BBQ Ribs",
    desc: "Slow cooked, fire finished, house BBQ glaze.",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1400&auto=format&fit=crop",
  },
  {
    num: "03",
    name: "Truffle Chicken",
    desc: "Charred chicken, creamy truffle sauce, parmesan.",
    img: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function Signatures() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".sig-card").forEach((card) => {
        gsap.fromTo(
          card,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 85%" },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className="bg-charcoal py-28 md:py-36">
      <div className="container-px mb-16">
        <p className="section-label mb-4">Straight from the Fire</p>
        <h2 className="display-heading text-cream text-5xl md:text-7xl uppercase">
          Signatures
        </h2>
      </div>

      <div className="flex flex-col">
        {DISHES.map((d) => (
          <div
            key={d.num}
            className="sig-card group relative border-t border-cream/10 last:border-b container-px py-10 md:py-14 grid md:grid-cols-[auto_1fr_auto] items-center gap-6 md:gap-14 overflow-hidden"
            data-cursor="View"
          >
            <span className="font-serif text-3xl md:text-4xl text-cream/30 group-hover:text-orange transition-colors duration-500">
              {d.num}
            </span>

            <div className="relative h-56 md:h-72 w-full md:w-[420px] overflow-hidden rounded-sm">
              <Image
                src={d.img}
                alt={d.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-orange/0 group-hover:bg-orange/20 transition-colors duration-500" />
            </div>

            <div className="flex-1">
              <h3 className="font-serif text-2xl md:text-4xl text-cream mb-3">{d.name}</h3>
              <p className="font-sans text-cream/60 max-w-md opacity-0 md:opacity-100 md:group-hover:opacity-100 transition-opacity duration-500">
                {d.desc}
              </p>
            </div>

            <ArrowRight
              className="hidden md:block text-cream/40 group-hover:text-orange group-hover:translate-x-2 transition-all duration-500"
              size={28}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
