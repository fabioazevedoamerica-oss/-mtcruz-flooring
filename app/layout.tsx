import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = "https://www.mtcruzflooring.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "MT Cruz Flooring | Tile, Hardwood & Vinyl — Georgia",
    template: "%s | MT Cruz Flooring",
  },
  description:
    "MT Cruz Flooring — premium tile, hardwood, vinyl & bathroom remodeling for homeowners across Georgia. Licensed, insured, 5-star rated. Free estimates. Call (943) 238-5890.",
  keywords: [
    "flooring Georgia",
    "tile installation Marietta",
    "hardwood flooring Atlanta",
    "vinyl flooring Kennesaw",
    "bathroom remodeling Georgia",
    "MT Cruz Flooring",
    "floor installation near me",
    "LVP flooring Georgia",
  ],
  authors: [{ name: "MT Cruz Flooring" }],
  creator: "MT Cruz Flooring",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "MT Cruz Flooring",
    title: "MT Cruz Flooring | Premium Tile, Hardwood & Vinyl — Georgia",
    description:
      "Premium flooring installation and bathroom remodeling. Serving Marietta, Atlanta, Kennesaw, Smyrna & all of Georgia. Free estimates.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "MT Cruz Flooring" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "MT Cruz Flooring | Premium Tile & Hardwood — Georgia",
    description: "Premium flooring installation across Georgia. Free estimates. (943) 238-5890.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${montserrat.variable} ${inter.variable}`}>
      <body className="min-h-screen antialiased bg-white text-[#0A0A0A]">{children}</body>
    </html>
  );
}
