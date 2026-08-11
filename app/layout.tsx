import type { Metadata } from "next";
import { Playfair_Display, Archivo } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Orange Tree Bar & Grill | MukeshDev Restaurant",
  description:
    "Experience bold fire-grilled food, handcrafted cocktails and unforgettable evenings at The Orange Tree Bar & Grill.",
  openGraph: {
    title: "The Orange Tree Bar & Grill | MukeshDev Restaurant",
    description:
      "Experience bold fire-grilled food, handcrafted cocktails and unforgettable evenings at The Orange Tree Bar & Grill.",
    type: "website",
    locale: "en_US",
  },
  metadataBase: new URL("https://theorangetree.example.com"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${archivo.variable}`}>
      <body className="grain antialiased">{children}</body>
    </html>
  );
}
