"use client";
import Image from "next/image";
import { motion } from "framer-motion";

/* New project photos first, then existing service shots */
const NEW_PHOTOS = [
  "/images/carousel-01.jpg",
  "/images/carousel-02.jpg",
  "/images/carousel-03.jpg",
  "/images/carousel-04.jpg",
  "/images/carousel-05.jpg",
  "/images/carousel-06.jpg",
  "/images/carousel-07.jpg",
  "/images/carousel-08.jpg",
  "/images/carousel-09.jpg",
  "/images/carousel-10.jpg",
  "/images/carousel-11.jpg",
  "/images/carousel-12.jpg",
  "/images/carousel-13.jpg",
  "/images/carousel-14.jpg",
  "/images/carousel-15.jpg",
  "/images/carousel-16.jpg",
  "/images/carousel-17.jpg",
  "/images/carousel-18.jpg",
  "/images/carousel-19.jpg",
  "/images/carousel-20.jpg",
  "/images/carousel-21.jpg",
];

const SERVICE_PHOTOS = [
  "/images/service-tile.png",
  "/images/service-hardwood.jpg",
  "/images/service-vinyl.jpg",
  "/images/service-lvp.jpg",
  "/images/service-bathroom.jpg",
  "/images/service-kitchen.jpg",
  "/images/service-staircases.jpg",
];

const ALL = [...NEW_PHOTOS, ...SERVICE_PHOTOS];

/* Split into two rows — odd indices go to row A, even to row B */
const ROW_A = ALL.filter((_, i) => i % 2 === 0);
const ROW_B = ALL.filter((_, i) => i % 2 !== 0);

/* Duplicate for seamless infinite loop */
const TRACK_A = [...ROW_A, ...ROW_A, ...ROW_A];
const TRACK_B = [...ROW_B, ...ROW_B, ...ROW_B];

function CarouselRow({ photos, reverse = false }: { photos: string[]; reverse?: boolean }) {
  return (
    <div className="relative overflow-hidden">
      <div
        className={reverse ? "carousel-track-b flex gap-4" : "carousel-track-a flex gap-4"}
        style={{ width: "max-content" }}
      >
        {photos.map((src, i) => (
          <div
            key={i}
            className="relative w-[280px] md:w-[340px] h-[190px] md:h-[230px] rounded-xl overflow-hidden shrink-0 group"
          >
            <Image
              src={src}
              alt="MT Cruz Flooring project"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="340px"
            />
            {/* dark scrim */}
            <div className="absolute inset-0 bg-black/25 group-hover:bg-black/5 transition-colors duration-500" />

            {/* Watermark — bottom right */}
            <div className="absolute bottom-3 right-3 flex items-center gap-1.5 opacity-70 group-hover:opacity-90 transition-opacity duration-300">
              {/* mini logo stripes */}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="0" y="1"  width="14" height="3" rx="0.8" fill="#D4581A" transform="rotate(-8 0 1)"  />
                <rect x="0" y="5.5" width="14" height="3" rx="0.8" fill="rgba(255,255,255,0.85)" transform="rotate(-8 0 5.5)" />
                <rect x="0" y="10" width="14" height="3" rx="0.8" fill="#2A7A3B" transform="rotate(-8 0 10)" />
              </svg>
              <span
                style={{ fontFamily: "var(--font-montserrat, Montserrat, sans-serif)", textShadow: "0 1px 3px rgba(0,0,0,0.6)" }}
                className="text-[9px] font-bold tracking-[0.15em] text-white uppercase leading-none"
              >
                MT Cruz Flooring
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FlooringCarousel() {
  return (
    <section className="bg-[#0A0A0A] py-20 md:py-28 overflow-hidden">
      {/* Header */}
      <motion.div
        className="max-w-7xl mx-auto px-6 md:px-10 mb-12"
        initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-0.5 bg-[#D4581A]" />
          <span className="text-xs font-display font-700 tracking-[0.25em] text-[#D4581A] uppercase">Portfolio</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-900 leading-tight tracking-tight text-white uppercase">
            Our Flooring<br className="sm:hidden" /> Services
          </h2>
          <p className="text-sm text-white/40 font-body max-w-xs">
            Every project is a showcase of precision, quality materials, and craftsmanship built to last.
          </p>
        </div>
      </motion.div>

      {/* Row A — scrolls right */}
      <div className="relative mb-4">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right,#0A0A0A,transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left,#0A0A0A,transparent)" }} />
        <CarouselRow photos={TRACK_A} reverse={false} />
      </div>

      {/* Row B — scrolls left (reverse) */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right,#0A0A0A,transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-20 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left,#0A0A0A,transparent)" }} />
        <CarouselRow photos={TRACK_B} reverse={true} />
      </div>

      <style>{`
        .carousel-track-a {
          animation: scroll-right 60s linear infinite;
        }
        .carousel-track-a:hover {
          animation-play-state: paused;
        }
        .carousel-track-b {
          animation: scroll-left 55s linear infinite;
        }
        .carousel-track-b:hover {
          animation-play-state: paused;
        }
        @keyframes scroll-right {
          0%   { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }
        @keyframes scroll-left {
          0%   { transform: translateX(calc(-100% / 3)); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
