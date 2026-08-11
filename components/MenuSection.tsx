"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const CATEGORIES = ["Starters", "Grills", "Mains", "Sides", "Desserts", "Cocktails"];

const ITEMS: Record<string, { name: string; desc: string; price: string }[]> = {
  Starters: [
    { name: "Charred Prawns", desc: "Garlic butter · lemon · herbs", price: "$18" },
    { name: "Smoked Beet Tartare", desc: "Whipped goat cheese · walnut", price: "$14" },
  ],
  Grills: [
    { name: "Orange Tree Steak", desc: "Grilled prime cut · roasted garlic · house jus", price: "$34" },
    { name: "Fire Roasted Chicken", desc: "Smoked herbs · charred lemon", price: "$24" },
  ],
  Mains: [
    { name: "Smoked BBQ Ribs", desc: "Slow cooked · house BBQ glaze", price: "$28" },
    { name: "Truffle Chicken", desc: "Creamy truffle sauce · parmesan", price: "$26" },
  ],
  Sides: [
    { name: "Charred Corn", desc: "Chili butter · lime · cotija", price: "$8" },
    { name: "Smoked Mash", desc: "Brown butter · chives", price: "$9" },
  ],
  Desserts: [
    { name: "Dark Chocolate Tart", desc: "Sea salt · orange zest · vanilla cream", price: "$12" },
    { name: "Charred Pineapple", desc: "Rum caramel · coconut sorbet", price: "$11" },
  ],
  Cocktails: [
    { name: "Orange Old Fashioned", desc: "Bourbon · burnt orange · bitters", price: "$16" },
    { name: "Smoked Negroni", desc: "Gin · campari · applewood smoke", price: "$17" },
  ],
};

export default function MenuSection() {
  const [active, setActive] = useState("Grills");
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!listRef.current) return;
    gsap.fromTo(
      listRef.current.children,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power2.out" }
    );
  }, [active]);

  return (
    <section id="menu" className="bg-charcoal py-28 md:py-36 container-px">
      <h2 className="display-heading text-cream text-5xl md:text-7xl uppercase mb-14">
        Eat
        <br />
        Drink
        <br />
        <span className="text-orange">Repeat.</span>
      </h2>

      <div className="flex flex-wrap gap-x-8 gap-y-4 border-b border-cream/10 pb-6 mb-10 overflow-x-auto">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`relative font-sans text-xs md:text-sm tracking-[0.2em] uppercase pb-2 whitespace-nowrap transition-colors ${
              active === c ? "text-orange" : "text-cream/50 hover:text-cream"
            }`}
          >
            {c}
            {active === c && (
              <span className="absolute left-0 -bottom-[26px] h-[2px] w-full bg-orange" />
            )}
          </button>
        ))}
      </div>

      <div ref={listRef} className="grid md:grid-cols-2 gap-x-16 gap-y-8">
        {ITEMS[active].map((item) => (
          <div
            key={item.name}
            className="flex justify-between items-baseline border-b border-dashed border-cream/15 pb-4 group"
          >
            <div>
              <h3 className="font-serif text-xl md:text-2xl text-cream group-hover:text-orange transition-colors">
                {item.name}
              </h3>
              <p className="font-sans text-sm text-cream/50 mt-1">{item.desc}</p>
            </div>
            <span className="font-sans text-cream/70">{item.price}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
