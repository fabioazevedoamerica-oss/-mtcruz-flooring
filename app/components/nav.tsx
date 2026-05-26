"use client";

import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const NAV_LINKS = [
  { label: "Services",  href: "#services" },
  { label: "About",     href: "#about" },
  { label: "Projects",  href: "#projects" },
  { label: "Reviews",   href: "#reviews" },
  { label: "Contact",   href: "#contact" },
];

function Logo({ dark = false }: { dark?: boolean }) {
  const text  = dark ? "#0A0A0A" : "#FAFAF8";
  const sub   = dark ? "#8C8480" : "rgba(250,250,248,0.55)";
  const bar1  = "#D4581A";
  const bar2  = dark ? "#0A0A0A" : "rgba(250,250,248,0.8)";
  const bar3  = "#2A7A3B";

  return (
    <svg width="172" height="42" viewBox="0 0 172 42" fill="none" aria-label="MT Cruz Flooring">
      {/* 3 diagonal floor plank stripes */}
      <rect x="0" y="5"  width="24" height="4.5" rx="1" fill={bar1} transform="rotate(-10 0 5)"  />
      <rect x="0" y="14" width="24" height="4.5" rx="1" fill={bar2} transform="rotate(-10 0 14)" />
      <rect x="0" y="23" width="24" height="4.5" rx="1" fill={bar3} transform="rotate(-10 0 23)" />
      <rect x="27" y="3" width="2" height="34" rx="1" fill={text} opacity="0.2" />
      <text x="35" y="20" fontFamily="var(--font-montserrat),Montserrat,sans-serif" fontWeight="800" fontSize="18" letterSpacing="0.05em" fill={text} dominantBaseline="middle">MT CRUZ</text>
      <text x="36" y="35" fontFamily="var(--font-montserrat),Montserrat,sans-serif" fontWeight="500" fontSize="8.5" letterSpacing="0.25em" fill={sub} dominantBaseline="middle">FLOORING</text>
      <circle cx="109" cy="35" r="1.8" fill={bar1} />
    </svg>
  );
}

export function Nav() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY }           = useScroll();
  const bgOp = useTransform(scrollY, [0, 60], [0, 1]);

  useEffect(() => {
    return scrollY.on("change", v => setScrolled(v > 50));
  }, [scrollY]);

  return (
    <>
      {/* Top info bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A] text-white/70 text-xs py-2 px-6 md:px-10 flex items-center justify-between">
        <span className="flex items-center gap-2">
          <svg className="w-3.5 h-3.5 text-[#D4581A] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
          <a href="tel:+19432385890" className="hover:text-white transition-colors">(943) 238-5890</a>
        </span>
        <span className="hidden sm:flex items-center gap-4">
          <span className="text-white/40">Serving All of Georgia</span>
          <a href="mailto:contactmtcruzconstruction@gmail.com" className="hover:text-white transition-colors">contactmtcruzconstruction@gmail.com</a>
        </span>
      </div>

      {/* Main nav */}
      <motion.header className="fixed top-[33px] left-0 right-0 z-40">
        <motion.div
          className="absolute inset-0 bg-white/97 backdrop-blur-md border-b border-gray-200/80 shadow-sm"
          style={{ opacity: bgOp }}
        />
        <nav className="relative flex items-center justify-between px-6 md:px-10 h-16 md:h-18">
          <a href="/">
            <motion.div
              initial={false}
              animate={{ opacity: 1 }}
            >
              {scrolled ? <Logo dark /> : <Logo />}
            </motion.div>
          </a>

          <ul className="hidden lg:flex items-center gap-8">
            {NAV_LINKS.map(l => (
              <li key={l.label}>
                <a href={l.href} className={`text-sm font-semibold tracking-wide uppercase transition-colors duration-200 ${scrolled ? "text-[#0A0A0A]/70 hover:text-[#0A0A0A]" : "text-white/75 hover:text-white"}`}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-3">
            <a href="tel:+19432385890" className={`text-sm font-medium transition-colors ${scrolled ? "text-[#0A0A0A]/60 hover:text-[#0A0A0A]" : "text-white/60 hover:text-white"}`}>
              (943) 238-5890
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4581A] text-white text-sm font-bold tracking-wide hover:bg-[#E8722C] transition-all duration-200 hover:scale-105 shadow-lg shadow-[#D4581A]/25">
              Free Estimate
            </a>
          </div>

          {/* Mobile hamburger */}
          <button onClick={() => setOpen(!open)} className="lg:hidden p-2 flex flex-col gap-1.5" aria-label="Menu">
            <motion.span animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }} className={`block w-6 h-0.5 rounded-full ${scrolled ? "bg-[#0A0A0A]" : "bg-white"}`} />
            <motion.span animate={{ opacity: open ? 0 : 1 }}              className={`block w-6 h-0.5 rounded-full ${scrolled ? "bg-[#0A0A0A]" : "bg-white"}`} />
            <motion.span animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }} className={`block w-6 h-0.5 rounded-full ${scrolled ? "bg-[#0A0A0A]" : "bg-white"}`} />
          </button>
        </nav>

        {/* Mobile menu */}
        <motion.div
          initial={false}
          animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="lg:hidden overflow-hidden bg-white border-t border-gray-200"
        >
          <div className="px-6 py-6 flex flex-col gap-4">
            {NAV_LINKS.map(l => (
              <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="text-base font-bold uppercase tracking-widest text-[#0A0A0A]/70 hover:text-[#0A0A0A]">
                {l.label}
              </a>
            ))}
            <a href="#contact" className="mt-2 inline-flex justify-center items-center px-6 py-3.5 rounded-full bg-[#D4581A] text-white font-bold tracking-wide">
              Get Free Estimate
            </a>
          </div>
        </motion.div>
      </motion.header>
    </>
  );
}
