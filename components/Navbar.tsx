"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { gsap } from "@/lib/gsap";

const LINKS = ["Menu", "Experience", "About", "Gallery", "Contact"];

export default function Navbar({ ready }: { ready: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!ready) return;
    gsap.fromTo(
      navRef.current,
      { y: -40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", delay: 0.2 }
    );
  }, [ready]);

  useEffect(() => {
    if (!overlayRef.current) return;
    if (open) {
      gsap.set(overlayRef.current, { display: "flex" });
      gsap.fromTo(overlayRef.current, { yPercent: -100 }, { yPercent: 0, duration: 0.6, ease: "power4.inOut" });
      gsap.fromTo(
        ".mobile-link",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, delay: 0.2, ease: "power3.out" }
      );
    } else {
      gsap.to(overlayRef.current, {
        yPercent: -100,
        duration: 0.5,
        ease: "power3.inOut",
        onComplete: () => gsap.set(overlayRef.current, { display: "none" }),
      });
    }
  }, [open]);

  return (
    <>
      <div
        ref={navRef}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-charcoal/85 backdrop-blur-md border-b border-cream/10" : "bg-transparent"
        }`}
      >
        <div className="container-px flex items-center justify-between py-5">
          <span className="font-sans font-extrabold tracking-widest text-sm md:text-base">
            MUKESHDEV
          </span>

       

          <nav className="hidden lg:flex items-center gap-8">
            {LINKS.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                data-cursor="View"
                className="font-sans text-xs tracking-[0.2em] uppercase text-cream/80 hover:text-orange transition-colors"
              >
                {l}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              data-cursor="Book"
              className="hidden md:inline-flex items-center gap-1 font-sans text-xs tracking-[0.2em] uppercase border border-orange text-orange px-5 py-3 rounded-full hover:bg-orange hover:text-charcoal transition-colors"
            >
              Book a Table <ArrowUpRight size={14} />
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden text-cream"
              aria-label="Toggle menu"
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      <div
        ref={overlayRef}
        className="fixed inset-0 z-[90] hidden flex-col items-center justify-center bg-charcoal gap-8"
      >
        {LINKS.map((l) => (
          <a
            key={l}
            href={`#${l.toLowerCase()}`}
            onClick={() => setOpen(false)}
            className="mobile-link display-heading text-4xl text-cream hover:text-orange transition-colors"
          >
            {l}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setOpen(false)}
          className="mobile-link btn-primary mt-4"
        >
          Book a Table <ArrowUpRight size={16} />
        </a>
      </div>
    </>
  );
}
