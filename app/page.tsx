"use client";

import { useState } from "react";
import Loader from "@/components/Loader";
import Navbar from "@/components/Navbar";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import Signatures from "@/components/Signatures";
import MenuSection from "@/components/MenuSection";
import FireSection from "@/components/FireSection";
import BarSection from "@/components/BarSection";
import Gallery from "@/components/Gallery";
import About from "@/components/About";
import Instagram from "@/components/Instagram";
import ReservationCTA from "@/components/ReservationCTA";
import Footer from "@/components/Footer";

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Loader onDone={() => setReady(true)} />
      <CustomCursor />
      <Navbar ready={ready} />
      <main>
        <Hero ready={ready} />
        <Intro />
        <Signatures />
        <MenuSection />
        <FireSection />
        <BarSection />
        <Gallery />
        <About />
        <Instagram />
        <ReservationCTA />
      </main>
      <Footer />
    </>
  );
}
