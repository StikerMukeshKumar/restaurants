"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    if (window.matchMedia("(max-width: 1024px)").matches) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.35, ease: "power3" });

    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("mousemove", move);

    const setLabel = (text: string, big?: boolean) => {
      cursor.textContent = text;
      gsap.to(cursor, {
        width: big ? 90 : 14,
        height: big ? 90 : 14,
        backgroundColor: text ? "#E86F24" : "#E86F24",
        duration: 0.3,
        ease: "power3.out",
      });
    };

    const handlers: { el: Element; label: string }[] = [];
    document.querySelectorAll("[data-cursor]").forEach((el) => {
      const label = el.getAttribute("data-cursor") || "";
      const enter = () => setLabel(label, true);
      const leave = () => setLabel("", false);
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
      handlers.push({ el, label });
    });

    return () => {
      window.removeEventListener("mousemove", move);
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor" />;
}
