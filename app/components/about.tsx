"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const POINTS = [
  "We treat every home like it's our own.",
  "Clean job sites — no mess left behind.",
  "Straight talk, fair pricing, no surprises.",
  "We show up on time and finish what we start.",
];

export function About() {
  return (
    <section id="about" className="bg-[#F8F6F4] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 md:gap-16 items-center">

        {/* Visual block */}
        <motion.div
          className="relative rounded-2xl overflow-hidden h-80 md:h-[480px]"
          initial={{ opacity: 0, x: -32 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <Image
            src="/images/about-team.jpg"
            alt="MT Cruz Flooring team"
            fill
            className="object-cover object-center"
            sizes="(max-width:768px) 100vw, 50vw"
            priority
          />
          {/* subtle dark scrim so the stats card stays readable */}
          <div className="absolute inset-0 bg-black/20" />
          {/* Floating stats card */}
          <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-5 shadow-lg">
            <div className="grid grid-cols-3 divide-x divide-[#E0DAD4]">
              {[["500+","Projects"],["8+","Yrs Exp"],["5.0★","Rating"]].map(([v,l]) => (
                <div key={l} className="text-center px-3 first:pl-0 last:pr-0">
                  <div className="text-xl font-display font-900 text-[#0A0A0A]">{v}</div>
                  <div className="text-[10px] font-display font-600 uppercase tracking-widest text-[#8C8480]">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 32 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as const, delay: 0.1 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-[#D4581A]" />
            <span className="text-xs font-display font-700 tracking-[0.25em] text-[#D4581A] uppercase">About MT Cruz</span>
          </div>
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-display font-900 leading-tight tracking-tight text-[#0A0A0A] uppercase mb-5">
            Quality Craftsmanship.<br />Every Single Job.
          </h2>
          <p className="text-[#4A4540] text-base leading-relaxed font-body mb-6">
            MT Cruz Flooring is a family-run flooring company serving homeowners across Georgia.
            We&apos;ve been installing floors the right way for over 8 years — with attention to detail
            that shows in every corner, every grout line, every finish.
          </p>
          <p className="text-[#4A4540] text-base leading-relaxed font-body mb-8">
            Whether you need new tile in the bathroom, hardwood in the living room, or a complete
            remodel from floor to ceiling — we handle it with professionalism and respect for your home.
          </p>
          <ul className="space-y-3 mb-8">
            {POINTS.map(p => (
              <li key={p} className="flex items-start gap-3">
                <span className="mt-1 w-5 h-5 rounded-full bg-[#2A7A3B] flex items-center justify-center shrink-0">
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                </span>
                <span className="text-[#0A0A0A] font-body text-sm">{p}</span>
              </li>
            ))}
          </ul>
          <a href="#contact" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0A0A0A] text-white font-display font-800 text-sm tracking-wide uppercase hover:bg-[#2A2A2A] transition-all duration-200 hover:scale-105">
            Get Free Estimate
          </a>
        </motion.div>
      </div>
    </section>
  );
}
