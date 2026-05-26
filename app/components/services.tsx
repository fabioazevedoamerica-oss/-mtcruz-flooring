"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const SERVICES = [
  {
    title: "Tile Installation",
    desc: "Large format, mosaic, porcelain & ceramic. Bathrooms, kitchens, living spaces — flawlessly set.",
    bg: "linear-gradient(145deg,#B0A498,#9C9086,#706860)",
    pattern: "linear-gradient(90deg,rgba(255,255,255,0.07) 1px,transparent 1px),linear-gradient(0deg,rgba(255,255,255,0.07) 1px,transparent 1px)",
    patternSize: "90px 90px",
    accent: "#2A7A3B",
    image: "/images/service-tile.png",
  },
  {
    title: "Hardwood Flooring",
    desc: "Solid & engineered hardwood installed with precision. Warm, timeless, and built to last decades.",
    bg: "linear-gradient(150deg,#C4875A,#9A6438,#6B3F2A)",
    pattern: "repeating-linear-gradient(175deg,transparent 0,transparent 44px,rgba(255,255,255,0.08) 44px,rgba(255,255,255,0.08) 46px)",
    patternSize: "auto",
    accent: "#D4581A",
    image: "/images/service-hardwood.jpg",
  },
  {
    title: "Vinyl Flooring",
    desc: "100% waterproof luxury vinyl plank — perfect for high-traffic areas, bathrooms & kitchens.",
    bg: "linear-gradient(145deg,#8A7E74,#706860,#504840)",
    pattern: "repeating-linear-gradient(178deg,transparent 0,transparent 38px,rgba(255,255,255,0.09) 38px,rgba(255,255,255,0.09) 40px)",
    patternSize: "auto",
    accent: "#2A7A3B",
    image: "/images/service-vinyl.jpg",
  },
  {
    title: "Laminate Flooring",
    desc: "Durable, affordable, and beautiful. Great wood look without the wood price tag.",
    bg: "linear-gradient(145deg,#A89070,#8A7258,#6A5240)",
    pattern: "repeating-linear-gradient(176deg,transparent 0,transparent 50px,rgba(255,255,255,0.07) 50px,rgba(255,255,255,0.07) 52px)",
    patternSize: "auto",
    accent: "#D4581A",
    image: "/images/service-lvp.jpg",
  },
  {
    title: "Bathroom Remodeling",
    desc: "Full bathroom transformations — floors, walls, showers, and more. From demo to final finish.",
    bg: "linear-gradient(145deg,#606870,#484E58,#2E3240)",
    pattern: "linear-gradient(90deg,rgba(255,255,255,0.05) 1px,transparent 1px),linear-gradient(0deg,rgba(255,255,255,0.05) 1px,transparent 1px)",
    patternSize: "70px 70px",
    accent: "#2A7A3B",
    image: "/images/service-bathroom.jpg",
  },
  {
    title: "Kitchen Backsplash",
    desc: "Subway tile, herringbone, mosaic — we install stunning backsplashes that define your kitchen.",
    bg: "linear-gradient(145deg,#B8A090,#9A8070,#786050)",
    pattern: "repeating-linear-gradient(45deg,transparent 0,transparent 18px,rgba(255,255,255,0.07) 18px,rgba(255,255,255,0.07) 20px),repeating-linear-gradient(-45deg,transparent 0,transparent 18px,rgba(255,255,255,0.05) 18px,rgba(255,255,255,0.05) 20px)",
    patternSize: "auto",
    accent: "#D4581A",
    image: "/images/service-kitchen.jpg",
  },
  {
    title: "Staircases",
    desc: "Hardwood stair treads, risers, and railings refinished or installed fresh. Make every step count.",
    bg: "linear-gradient(145deg,#3C2818,#2C1810,#1C0E08)",
    pattern: "repeating-linear-gradient(90deg,transparent 0,transparent 28px,rgba(196,149,106,0.12) 28px,rgba(196,149,106,0.12) 30px)",
    patternSize: "auto",
    accent: "#C4956A",
    image: "/images/service-staircases.jpg",
  },
];

const card = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Services() {
  return (
    <section id="services" className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        {/* Header */}
        <motion.div
          className="mb-14 md:mb-16"
          initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-[#D4581A]" />
            <span className="text-xs font-display font-700 tracking-[0.25em] text-[#D4581A] uppercase">What We Do</span>
          </div>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-900 leading-tight tracking-tight text-[#0A0A0A] uppercase mb-4">
            Our Services
          </h2>
          <p className="text-base md:text-lg text-[#4A4540] max-w-xl font-body leading-relaxed">
            From tile to hardwood to full bathroom remodels — we do it all with precision and care.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.08 }}
        >
          {SERVICES.map((svc) => (
            <motion.div key={svc.title} variants={card} className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
              {/* Visual */}
              <div className="relative h-44 overflow-hidden" style={{ background: svc.bg }}>
                {(svc as typeof svc & { image?: string }).image ? (
                  <Image
                    src={(svc as typeof svc & { image?: string }).image!}
                    alt={svc.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 25vw"
                  />
                ) : (
                  <div className="absolute inset-0" style={{ backgroundImage: svc.pattern, backgroundSize: svc.patternSize }} />
                )}
                <div className="absolute inset-0 bg-black/20" />
                {/* Accent corner */}
                <div className="absolute top-4 left-4 w-1 h-8 rounded-full" style={{ background: svc.accent }} />
              </div>
              {/* Content */}
              <div className="bg-white p-5">
                <h3 className="text-base font-display font-800 uppercase tracking-wide text-[#0A0A0A] mb-2">{svc.title}</h3>
                <p className="text-sm text-[#4A4540] leading-relaxed font-body mb-4">{svc.desc}</p>
                <a href="#contact" className="inline-flex items-center gap-1.5 text-sm font-display font-700 uppercase tracking-wide text-[#D4581A] hover:gap-2.5 transition-all duration-200 group/link">
                  Learn More
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
                </a>
              </div>
            </motion.div>
          ))}

          {/* CTA card */}
          <motion.div variants={card} className="rounded-2xl bg-[#D4581A] p-8 flex flex-col justify-between min-h-[240px]">
            <div>
              <p className="text-white/70 text-sm font-display font-600 uppercase tracking-widest mb-3">Ready to start?</p>
              <h3 className="text-2xl font-display font-900 text-white uppercase leading-tight">Get Your Free Estimate Today</h3>
            </div>
            <a href="#contact" className="inline-flex items-center justify-center gap-2 mt-6 px-6 py-3.5 rounded-full bg-white text-[#D4581A] font-display font-800 text-sm tracking-wide uppercase hover:bg-[#F8F6F4] transition-colors">
              Contact Us
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
