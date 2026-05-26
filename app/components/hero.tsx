"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { VideoBg } from "./video-bg";

/* ── Scene CSS styles ── */
const S1: React.CSSProperties = { background: "linear-gradient(168deg,#C4875A 0%,#9A6438 25%,#7A4E2A 50%,#4A2C14 100%)" };
const S1P: React.CSSProperties = { position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(178deg,transparent 0px,transparent 56px,rgba(196,135,80,0.14) 56px,rgba(196,135,80,0.14) 58px),repeating-linear-gradient(88deg,transparent 0px,transparent 180px,rgba(90,55,25,0.09) 180px,rgba(90,55,25,0.09) 182px)" };
const S2: React.CSSProperties = { background: "linear-gradient(145deg,#B0A498 0%,#9C9086 25%,#807870 50%,#606058 100%)" };
const S2P: React.CSSProperties = { position:"absolute", inset:0, backgroundImage:"linear-gradient(90deg,rgba(255,255,255,0.07) 1px,transparent 1px),linear-gradient(0deg,rgba(255,255,255,0.07) 1px,transparent 1px)", backgroundSize:"110px 110px" };
const S3: React.CSSProperties = { background: "linear-gradient(162deg,#2C1810 0%,#3D2318 30%,#1E0E06 60%,#100804 100%)" };
const S3P: React.CSSProperties = { position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(45deg,transparent 0px,transparent 22px,rgba(196,149,106,0.09) 22px,rgba(196,149,106,0.09) 24px),repeating-linear-gradient(-45deg,transparent 0px,transparent 22px,rgba(196,149,106,0.05) 22px,rgba(196,149,106,0.05) 24px)" };
const S4: React.CSSProperties = { background: "linear-gradient(158deg,#9A8878 0%,#7E6E60 25%,#625448 60%,#3E3630 100%)" };
const S4P: React.CSSProperties = { position:"absolute", inset:0, backgroundImage:"repeating-linear-gradient(174deg,transparent 0px,transparent 44px,rgba(255,255,255,0.07) 44px,rgba(255,255,255,0.07) 46px)" };

const STATS = [
  { value: "500+",  label: "Projects Done" },
  { value: "8+",   label: "Years Experience" },
  { value: "5★",    label: "Google Rating" },
  { value: "100%",  label: "Licensed & Insured" },
];

const stagger: Variants = { hidden:{}, show:{ transition:{ staggerChildren:0.1, delayChildren:0.3 } } };
const fadeUp:  Variants = { hidden:{ opacity:0, y:36 }, show:{ opacity:1, y:0, transition:{ duration:0.8, ease:[0.22,1,0.36,1] as const } } };
const fadeIn:  Variants = { hidden:{ opacity:0 }, show:{ opacity:1, transition:{ duration:1 } } };

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const overlayOp = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] flex flex-col overflow-hidden bg-[#0F0906]">

      {/* ── Cinematic video background ── */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Two-video crossfade player */}
        <VideoBg />
        {/* Overlays */}
        <div className="absolute inset-0 z-10" style={{ background:"radial-gradient(ellipse 90% 80% at 55% 45%,transparent 10%,rgba(8,4,2,0.52) 55%,rgba(8,4,2,0.90) 100%)" }}/>
        <div className="absolute bottom-0 left-0 right-0 h-48 z-10" style={{ background:"linear-gradient(to top,#0A0A0A,transparent)" }}/>
        <div className="absolute inset-0 z-10" style={{ background:"linear-gradient(90deg,rgba(8,4,2,0.6) 0%,rgba(8,4,2,0.15) 55%,transparent 100%)" }}/>
        <div className="absolute bottom-0 left-0 w-[500px] h-[300px] z-10 opacity-20" style={{ background:"radial-gradient(ellipse at 0% 100%,#2A7A3B,transparent 65%)" }}/>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] z-10 opacity-10" style={{ background:"radial-gradient(ellipse at 100% 0%,#D4581A,transparent 65%)" }}/>
      </div>

      {/* ── Content ── */}
      <motion.div
        className="relative z-20 flex flex-col justify-center flex-1 px-6 md:px-10 lg:px-16 xl:px-24 pt-36 md:pt-44 pb-20"
        variants={stagger} initial="hidden" animate="show"
      >
        {/* Eyebrow */}
        <motion.div variants={fadeIn} className="flex items-center gap-3 mb-6">
          <div className="w-8 h-0.5 bg-[#D4581A]"/>
          <span className="text-[11px] font-display font-600 tracking-[0.28em] text-[#D4581A] uppercase">Licensed · Insured · Georgia</span>
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-1">
          <motion.h1 variants={fadeUp} className="text-[clamp(2.6rem,7vw,6.5rem)] font-display font-900 leading-[0.92] tracking-[-0.02em] text-white uppercase">
            Beautiful Floors
          </motion.h1>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h1 variants={fadeUp} className="text-[clamp(2.6rem,7vw,6.5rem)] font-display font-900 leading-[0.92] tracking-[-0.02em] text-[#D4581A] uppercase">
            Change Everything.
          </motion.h1>
        </div>

        <motion.p variants={fadeUp} className="max-w-[480px] text-base md:text-lg text-white/60 leading-relaxed font-body mb-10">
          Premium tile, hardwood, vinyl &amp; remodeling services for homeowners in Georgia.
          Quality craftsmanship. Zero headaches.
        </motion.p>

        {/* CTAs */}
        <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 mb-8">
          <a href="#contact" className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#D4581A] text-white font-display font-800 text-sm tracking-wide uppercase hover:bg-[#E8722C] transition-all duration-200 hover:scale-105 shadow-xl shadow-[#D4581A]/30">
            Get Free Estimate
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
          <a href="#projects" className="group inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full border-2 border-white/30 text-white font-display font-700 text-sm tracking-wide uppercase hover:border-white/70 hover:bg-white/8 transition-all duration-200">
            View Projects
          </a>
        </motion.div>

        {/* Phone */}
        <motion.a variants={fadeIn} href="tel:+19432385890" className="flex items-center gap-2 text-white/50 hover:text-white text-sm transition-colors w-fit">
          <svg className="w-4 h-4 text-[#2A7A3B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          (943) 238-5890 — Call or text anytime
        </motion.a>
      </motion.div>

      {/* ── Stats bar ── */}
      <motion.div
        className="relative z-20 border-t border-white/[0.08] bg-black/50 backdrop-blur-md"
        initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }}
        transition={{ delay:1.1, duration:0.8, ease:[0.22,1,0.36,1] as const }}
      >
        <div className="grid grid-cols-2 md:grid-cols-4 px-6 md:px-10 lg:px-16 xl:px-24">
          {STATS.map((s, i) => (
            <div key={s.label} className={`py-5 px-5 flex flex-col gap-1 ${i<3?"border-r border-white/[0.07]":""} ${i===0?"pl-0":""} ${i===3?"pr-0":""}`}>
              <span className="text-[clamp(1.4rem,2.5vw,2rem)] font-display font-800 text-white leading-none">{s.value}</span>
              <span className="text-[10px] tracking-[0.2em] text-white/40 uppercase font-display font-600">{s.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scene dots */}
      <motion.div className="absolute bottom-[5.5rem] left-6 md:left-10 z-20 flex gap-2" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:2}} style={{opacity:overlayOp}}>
        {["dot-1","dot-2","dot-3","dot-4"].map(d => <div key={d} className={`${d} h-0.5 w-2 rounded-full origin-left`} style={{backgroundColor:"rgba(250,250,248,0.3)"}}/>)}
      </motion.div>
    </section>
  );
}
