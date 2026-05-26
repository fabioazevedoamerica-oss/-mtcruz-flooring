"use client";
import { motion } from "framer-motion";

export function CTA() {
  return (
    <section id="contact" className="relative bg-[#D4581A] py-20 md:py-28 overflow-hidden">
      {/* Background texture */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage:"repeating-linear-gradient(175deg,transparent 0,transparent 56px,rgba(255,255,255,0.3) 56px,rgba(255,255,255,0.3) 58px)" }}/>
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10 rounded-full" style={{ background:"radial-gradient(circle,white,transparent 70%)", transform:"translate(30%,-30%)" }}/>

      <div className="relative max-w-4xl mx-auto px-6 md:px-10 text-center">
        <motion.div initial={{opacity:0,y:32}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.8,ease:[0.22,1,0.36,1] as const}}>
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-8 h-0.5 bg-white/40"/>
            <span className="text-xs font-display font-700 tracking-[0.28em] text-white/70 uppercase">Get Started Today</span>
            <div className="w-8 h-0.5 bg-white/40"/>
          </div>
          <h2 className="text-[clamp(2.2rem,6vw,5rem)] font-display font-900 leading-tight tracking-tight text-white uppercase mb-6">
            Ready To Love<br />Your Floors Again?
          </h2>
          <p className="text-white/75 text-base md:text-lg font-body max-w-xl mx-auto mb-10">
            Call or text us today for a free, no-pressure estimate.
            We&apos;ll come to your home, measure everything, and give you a clear price — same day.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a href="#estimate" className="inline-flex items-center justify-center gap-2 px-9 py-4.5 rounded-full bg-white text-[#D4581A] font-display font-900 text-sm tracking-wide uppercase hover:bg-[#F8F6F4] transition-all duration-200 hover:scale-105 shadow-xl">
              Schedule Free Estimate
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
            <a href="tel:+19432385890" className="inline-flex items-center justify-center gap-2 px-9 py-4.5 rounded-full border-2 border-white/40 text-white font-display font-800 text-sm tracking-wide uppercase hover:border-white hover:bg-white/10 transition-all duration-200">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
              (943) 238-5890
            </a>
          </div>

          <p className="text-white/50 text-xs font-body">Licensed &amp; Insured · Serving All of Georgia · Fast Response</p>
        </motion.div>
      </div>
    </section>
  );
}
