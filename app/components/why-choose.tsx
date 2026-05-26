"use client";
import { motion } from "framer-motion";

const REASONS = [
  { icon:"M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", title:"Clean Job Sites", desc:"We protect your home while we work. Floors covered, mess contained, site cleaned up at the end of every day." },
  { icon:"M7 20l4-16m2 16l4-16M6 9h14M4 15h14", title:"Transparent Pricing", desc:"Get a clear, itemized quote upfront. No hidden fees. No surprise invoices. What we quote is what you pay." },
  { icon:"M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z", title:"Professional Crew", desc:"Our installers are trained, background-checked, and proud of their craft. No subcontractor surprises." },
  { icon:"M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z", title:"High-End Finishes", desc:"We don&apos;t cut corners on materials or details. Every transition, every edge, every grout line matters." },
  { icon:"M13 10V3L4 14h7v7l9-11h-7z", title:"Fast Turnaround", desc:"We work efficiently without sacrificing quality. Most residential jobs completed in 1–3 days." },
  { icon:"M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z", title:"Detail-Oriented Install", desc:"Pattern alignment, leveling, expansion gaps — the small stuff that separates good floors from great ones." },
];

export function WhyChoose() {
  return (
    <section className="bg-[#0A0A0A] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div className="mb-14 md:mb-16" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-[#D4581A]"/>
            <span className="text-xs font-display font-700 tracking-[0.25em] text-[#D4581A] uppercase">Why MT Cruz</span>
          </div>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-900 leading-tight tracking-tight text-white uppercase">
            Why Homeowners Choose MT Cruz
          </h2>
        </motion.div>

        <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden" whileInView="show" viewport={{once:true,margin:"-60px"}}
          transition={{staggerChildren:0.08}}
        >
          {REASONS.map(r => (
            <motion.div key={r.title}
              variants={{hidden:{opacity:0,y:24},show:{opacity:1,y:0,transition:{duration:0.6,ease:[0.22,1,0.36,1] as const}}}}
              className="group p-6 rounded-2xl border border-white/8 hover:border-[#D4581A]/50 hover:bg-white/3 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-[#D4581A]/10 flex items-center justify-center mb-4 group-hover:bg-[#D4581A]/20 transition-colors">
                <svg className="w-5 h-5 text-[#D4581A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={r.icon}/>
                </svg>
              </div>
              <h3 className="text-base font-display font-800 uppercase tracking-wide text-white mb-2">{r.title}</h3>
              <p className="text-sm text-white/50 font-body leading-relaxed" dangerouslySetInnerHTML={{__html:r.desc}}/>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
