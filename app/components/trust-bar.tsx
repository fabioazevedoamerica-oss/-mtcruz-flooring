"use client";
import { motion } from "framer-motion";

const ITEMS = [
  { icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z", label: "Licensed & Insured" },
  { icon: "M13 10V3L4 14h7v7l9-11h-7z", label: "Fast Installation" },
  { icon: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z", label: "Premium Craftsmanship" },
  { icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z", label: "5-Star Service" },
];

export function TrustBar() {
  return (
    <section className="bg-[#1E5A2A] py-4 md:py-5">
      <motion.div
        className="max-w-6xl mx-auto px-6 md:px-10"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-wrap justify-center md:justify-between gap-4 md:gap-0">
          {ITEMS.map((item, i) => (
            <div key={i} className="flex items-center gap-2.5 text-white">
              <svg className="w-4 h-4 text-[#7BC98A] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
              <span className="text-sm font-display font-700 tracking-wide uppercase">{item.label}</span>
              {i < ITEMS.length - 1 && <span className="hidden md:block ml-4 w-px h-4 bg-white/20" />}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
