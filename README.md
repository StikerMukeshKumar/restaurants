# The Orange Tree Bar & Grill — MukeshDev Restaurant

A premium, cinematic restaurant website built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and GSAP (with ScrollTrigger).

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Stack
- Next.js 14 App Router + TypeScript
- Tailwind CSS (custom brand palette: charcoal, burnt orange, cream, brass, olive)
- GSAP + ScrollTrigger (loader, hero reveal, scroll reveals, parallax, clip-path reveals, magnetic-style custom cursor)
- lucide-react icons
- next/image with Unsplash imagery (swap for your own photography before launch)

## Structure
- `app/` — root layout, global styles, home page
- `components/` — Navbar, Loader, CustomCursor, Hero, Intro, Signatures, MenuSection, FireSection, BarSection, Gallery, About, Instagram, ReservationCTA, Footer
- `lib/gsap.ts` — shared GSAP + ScrollTrigger registration

## Notes
- All imagery is sourced from Unsplash as placeholders — replace with licensed brand photography before production use.
- Update contact details, address, and social links in `components/Footer.tsx` and `components/ReservationCTA.tsx`.
- Custom cursor auto-disables under 1024px (touch/tablet/mobile).
