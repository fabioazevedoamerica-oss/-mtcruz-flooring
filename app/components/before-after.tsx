"use client";
import Image from "next/image";
import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";

function Slider() {
  const [pos, setPos] = useState(50); // percentage
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = useCallback((clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = Math.min(100, Math.max(0, ((clientX - rect.left) / rect.width) * 100));
    setPos(pct);
  }, []);

  const onMouseDown = () => { dragging.current = true; };
  const onMouseMove = (e: React.MouseEvent) => { if (dragging.current) updatePos(e.clientX); };
  const onMouseUp   = () => { dragging.current = false; };

  const onTouchMove = (e: React.TouchEvent) => { updatePos(e.touches[0].clientX); };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[340px] md:h-[500px] rounded-2xl overflow-hidden cursor-col-resize select-none"
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
      onTouchMove={onTouchMove}
    >
      {/* AFTER — full width base */}
      <div className="absolute inset-0">
        <Image src="/images/before-after-after.jpg" alt="After" fill className="object-cover" sizes="(max-width:768px) 100vw, 800px" priority />
        <div className="absolute bottom-5 right-5 px-3 py-1.5 rounded-full bg-[#2A7A3B] text-white text-xs font-display font-800 uppercase tracking-widest">
          After
        </div>
        {/* Watermark */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5" style={{ opacity: 0.75 }}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="0" y="1"   width="14" height="3" rx="0.8" fill="#D4581A" transform="rotate(-8 0 1)"   />
            <rect x="0" y="5.5" width="14" height="3" rx="0.8" fill="rgba(255,255,255,0.9)" transform="rotate(-8 0 5.5)" />
            <rect x="0" y="10"  width="14" height="3" rx="0.8" fill="#2A7A3B" transform="rotate(-8 0 10)"  />
          </svg>
          <span style={{ fontFamily:"var(--font-montserrat,Montserrat,sans-serif)", textShadow:"0 1px 4px rgba(0,0,0,0.7)" }}
            className="text-[9px] font-bold tracking-[0.15em] text-white uppercase leading-none">
            MT Cruz Flooring
          </span>
        </div>
      </div>

      {/* BEFORE — clipped to left of slider */}
      <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
        <div className="absolute inset-0" style={{ width: containerRef.current ? `${containerRef.current.offsetWidth}px` : "100vw" }}>
          <Image src="/images/before-after-before.jpg" alt="Before" fill className="object-cover" sizes="(max-width:768px) 100vw, 800px" priority />
          <div className="absolute bottom-5 left-5 px-3 py-1.5 rounded-full bg-[#0A0A0A]/80 text-white text-xs font-display font-800 uppercase tracking-widest">
            Before
          </div>
          {/* Watermark */}
          <div className="absolute top-4 left-4 flex items-center gap-1.5" style={{ opacity: 0.75 }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="0" y="1"   width="14" height="3" rx="0.8" fill="#D4581A" transform="rotate(-8 0 1)"   />
              <rect x="0" y="5.5" width="14" height="3" rx="0.8" fill="rgba(255,255,255,0.9)" transform="rotate(-8 0 5.5)" />
              <rect x="0" y="10"  width="14" height="3" rx="0.8" fill="#2A7A3B" transform="rotate(-8 0 10)"  />
            </svg>
            <span style={{ fontFamily:"var(--font-montserrat,Montserrat,sans-serif)", textShadow:"0 1px 4px rgba(0,0,0,0.7)" }}
              className="text-[9px] font-bold tracking-[0.15em] text-white uppercase leading-none">
              MT Cruz Flooring
            </span>
          </div>
        </div>
      </div>

      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white z-20"
        style={{ left: `${pos}%` }}
      />

      {/* Handle */}
      <div
        className="absolute top-1/2 z-30 -translate-y-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-white shadow-xl flex items-center justify-center cursor-col-resize"
        style={{ left: `${pos}%` }}
        onMouseDown={onMouseDown}
        onTouchStart={() => { dragging.current = true; }}
        onTouchEnd={() => { dragging.current = false; }}
      >
        {/* chevrons */}
        <svg className="w-5 h-5 text-[#0A0A0A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 9l-4 3 4 3M16 9l4 3-4 3" />
        </svg>
      </div>
    </div>
  );
}

export function BeforeAfter() {
  return (
    <section id="projects" className="bg-white py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-[#D4581A]" />
            <span className="text-xs font-display font-700 tracking-[0.25em] text-[#D4581A] uppercase">Our Work</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-900 leading-tight tracking-tight text-[#0A0A0A] uppercase">
              See The<br className="sm:hidden" /> Transformation
            </h2>
            <p className="text-sm text-[#4A4540] font-body max-w-xs">
              Drag the slider to compare before and after. Every detail — precision installed.
            </p>
          </div>
        </motion.div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <Slider />
        </motion.div>

        {/* Caption */}
        <motion.p
          className="mt-5 text-center text-xs text-[#8C8480] font-body tracking-wide"
          initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
        >
          Drag left or right to reveal · MT Cruz Flooring · Marietta, GA
        </motion.p>
      </div>
    </section>
  );
}
