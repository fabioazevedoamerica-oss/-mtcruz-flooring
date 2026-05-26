"use client";
import { useState } from "react";
import { motion } from "framer-motion";

const PROJECTS = [
  { label:"Tile Installation", room:"Master Bathroom", bg1:"linear-gradient(145deg,#B0A498,#807870)", bg2:"linear-gradient(145deg,#D4C8BC,#E8E0D8)", tag:"Tile" },
  { label:"Hardwood Install",  room:"Living Room",     bg1:"linear-gradient(150deg,#5C3520,#3D2010)", bg2:"linear-gradient(150deg,#C4875A,#A06840)", tag:"Hardwood" },
  { label:"Vinyl Plank",       room:"Kitchen",         bg1:"linear-gradient(145deg,#504840,#383028)", bg2:"linear-gradient(145deg,#9A8878,#7E6E60)", tag:"Vinyl" },
  { label:"Bathroom Remodel",  room:"Guest Bath",      bg1:"linear-gradient(145deg,#484E58,#2E3240)", bg2:"linear-gradient(145deg,#90A0B0,#B0C0CC)", tag:"Remodel" },
  { label:"Kitchen Backsplash",room:"Kitchen",         bg1:"linear-gradient(145deg,#504030,#382818)", bg2:"linear-gradient(145deg,#C0A88C,#D4BCA0)", tag:"Tile" },
  { label:"Staircase Refinish",room:"Main Staircase",  bg1:"linear-gradient(145deg,#2C1810,#1C0E08)", bg2:"linear-gradient(145deg,#8A6448,#C4956A)", tag:"Hardwood" },
];

function BeforeAfter() {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative rounded-2xl overflow-hidden h-72 md:h-96 select-none cursor-col-resize shadow-xl"
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos(Math.min(90, Math.max(10, ((e.clientX - r.left) / r.width) * 100)));
      }}
      onTouchMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        setPos(Math.min(90, Math.max(10, ((e.touches[0].clientX - r.left) / r.width) * 100)));
      }}
    >
      {/* AFTER */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(150deg,#C4875A 0%,#A06840 40%,#784E28 100%)" }}>
        <div className="absolute inset-0" style={{ backgroundImage:"repeating-linear-gradient(175deg,transparent 0,transparent 56px,rgba(255,255,255,0.09) 56px,rgba(255,255,255,0.09) 58px)" }}/>
        <div className="absolute inset-0 bg-black/20"/>
        <div className="absolute bottom-5 right-5 bg-[#2A7A3B] text-white text-xs font-display font-800 uppercase tracking-widest px-3 py-1.5 rounded-full">After</div>
      </div>
      {/* BEFORE */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath:`inset(0 ${100-pos}% 0 0)` }}>
        <div className="absolute inset-0" style={{ background:"linear-gradient(145deg,#5C4030,#3A2018,#200E04)" }}>
          <div className="absolute inset-0" style={{ backgroundImage:"repeating-linear-gradient(175deg,transparent 0,transparent 40px,rgba(100,60,20,0.15) 40px,rgba(100,60,20,0.15) 42px)" }}/>
          <div className="absolute inset-0 bg-black/35"/>
          <div className="absolute bottom-5 left-5 bg-[#D4581A] text-white text-xs font-display font-800 uppercase tracking-widest px-3 py-1.5 rounded-full">Before</div>
        </div>
      </div>
      {/* Divider */}
      <div className="absolute top-0 bottom-0 z-10 flex items-center" style={{ left:`${pos}%`, transform:"translateX(-50%)" }}>
        <div className="w-0.5 h-full bg-white/80"/>
        <div className="absolute w-9 h-9 rounded-full bg-white shadow-lg flex items-center justify-center">
          <svg className="w-5 h-5 text-[#0A0A0A]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l-3 3 3 3M16 9l3 3-3 3"/></svg>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div className="mb-14" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-[#D4581A]"/>
            <span className="text-xs font-display font-700 tracking-[0.25em] text-[#D4581A] uppercase">Our Work</span>
          </div>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-900 leading-tight tracking-tight text-[#0A0A0A] uppercase mb-4">
            Real Home Transformations
          </h2>
          <p className="text-base text-[#4A4540] font-body max-w-xl">Drag the slider to see before &amp; after. Every project is a homeowner&apos;s story.</p>
        </motion.div>

        {/* Before/After */}
        <motion.div className="mb-10" initial={{opacity:0,scale:0.97}} whileInView={{opacity:1,scale:1}} viewport={{once:true}} transition={{duration:0.7}}>
          <BeforeAfter/>
        </motion.div>

        {/* Project grid */}
        <motion.div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10"
          initial="hidden" whileInView="show" viewport={{once:true,margin:"-60px"}}
          transition={{staggerChildren:0.07}}
        >
          {PROJECTS.map(p => (
            <motion.div key={p.label}
              variants={{hidden:{opacity:0,y:20},show:{opacity:1,y:0,transition:{duration:0.5,ease:[0.22,1,0.36,1] as const}}}}
              className="group relative rounded-xl overflow-hidden h-44 md:h-56 cursor-pointer"
            >
              <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-105" style={{background:p.bg2}}/>
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300"/>
              <div className="absolute inset-0 p-4 flex flex-col justify-end">
                <span className="text-[10px] font-display font-700 uppercase tracking-widest text-white/60 mb-1">{p.tag}</span>
                <p className="text-sm font-display font-800 uppercase text-white leading-tight">{p.label}</p>
                <p className="text-xs text-white/50 font-body">{p.room}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="text-center">
          <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full border-2 border-[#0A0A0A] text-[#0A0A0A] font-display font-800 text-sm uppercase tracking-wide hover:bg-[#0A0A0A] hover:text-white transition-all duration-200">
            View All Projects
          </a>
        </div>
      </div>
    </section>
  );
}
