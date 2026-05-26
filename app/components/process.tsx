"use client";
import { motion } from "framer-motion";

const STEPS = [
  { n:"01", title:"Free Consultation", desc:"We come to your home, assess the space, and talk through your goals — no obligation." },
  { n:"02", title:"Measurements",      desc:"Precise measurements taken so we can give you an accurate, itemized quote." },
  { n:"03", title:"Material Selection", desc:"We guide you through flooring options that match your style and budget." },
  { n:"04", title:"Installation",       desc:"Our crew shows up on time and installs with care, precision, and professionalism." },
  { n:"05", title:"Final Walkthrough",  desc:"We walk every inch of the job with you to make sure you're 100% satisfied." },
];

export function Process() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div className="mb-14" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-0.5 bg-[#D4581A]"/>
            <span className="text-xs font-display font-700 tracking-[0.25em] text-[#D4581A] uppercase">How It Works</span>
          </div>
          <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-900 leading-tight tracking-tight text-[#0A0A0A] uppercase">
            Simple 5-Step Process
          </h2>
        </motion.div>

        {/* Desktop horizontal steps */}
        <div className="hidden md:block relative">
          {/* connector line */}
          <div className="absolute top-8 left-[calc(10%-1px)] right-[calc(10%-1px)] h-0.5 bg-[#E0DAD4] z-0"/>
          <motion.div className="relative z-10 grid grid-cols-5 gap-4"
            initial="hidden" whileInView="show" viewport={{once:true,margin:"-60px"}}
            transition={{staggerChildren:0.1}}
          >
            {STEPS.map((s,i) => (
              <motion.div key={s.n}
                variants={{hidden:{opacity:0,y:20},show:{opacity:1,y:0,transition:{duration:0.55,ease:[0.22,1,0.36,1] as const}}}}
                className="flex flex-col items-center text-center"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-5 font-display font-900 text-lg shadow-lg ${i===0||i===4?"bg-[#D4581A] text-white":"bg-white text-[#0A0A0A] border-2 border-[#E0DAD4]"}`}>
                  {s.n}
                </div>
                <h3 className="text-sm font-display font-800 uppercase tracking-wide text-[#0A0A0A] mb-2">{s.title}</h3>
                <p className="text-xs text-[#8C8480] font-body leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile vertical steps */}
        <motion.div className="md:hidden space-y-0"
          initial="hidden" whileInView="show" viewport={{once:true}} transition={{staggerChildren:0.08}}
        >
          {STEPS.map((s,i) => (
            <motion.div key={s.n}
              variants={{hidden:{opacity:0,x:-20},show:{opacity:1,x:0,transition:{duration:0.5,ease:[0.22,1,0.36,1] as const}}}}
              className="flex gap-5 relative"
            >
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-display font-900 text-sm shrink-0 shadow-md ${i===0||i===4?"bg-[#D4581A] text-white":"bg-white text-[#0A0A0A] border-2 border-[#E0DAD4]"}`}>{s.n}</div>
                {i < STEPS.length-1 && <div className="w-0.5 flex-1 my-2 bg-[#E0DAD4]"/>}
              </div>
              <div className="pb-8 pt-2">
                <h3 className="text-sm font-display font-800 uppercase tracking-wide text-[#0A0A0A] mb-1">{s.title}</h3>
                <p className="text-sm text-[#8C8480] font-body leading-relaxed">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
