"use client";

import Image from "next/image";
import { Instagram as InstagramIcon, ArrowUpRight } from "lucide-react";

const IMAGES = [
  "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1546171753-97d7676e4602?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=500&auto=format&fit=crop",
];

export default function Instagram() {
  return (
    <section className="bg-charcoal py-28 md:py-36 container-px">
      <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
        <h2 className="display-heading text-cream text-4xl md:text-6xl uppercase">
          Follow the Flavor.
        </h2>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="Explore"
          className="font-sans text-sm tracking-widest uppercase text-orange flex items-center gap-1"
        >
          @theorangetree <ArrowUpRight size={16} />
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-6 gap-3 md:gap-4">
        {IMAGES.map((src, i) => (
          <div
            key={i}
            data-cursor="Explore"
            className="relative aspect-square overflow-hidden rounded-sm group"
          >
            <Image src={src} alt="Instagram post" fill className="object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-orange/0 group-hover:bg-orange/40 transition-colors duration-500 flex items-center justify-center">
              <InstagramIcon
                className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                size={24}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
