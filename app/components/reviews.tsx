"use client";
import { motion } from "framer-motion";

const REVIEWS = [
  { name:"Sandra M.", loc:"Marietta, GA", stars:5, date:"2 weeks ago", text:"MT Cruz completely transformed our master bathroom. The tile work is flawless — every line perfectly straight. They were clean, on time, and done in 2 days. Already hired them for the kitchen." },
  { name:"James & Carla T.", loc:"Kennesaw, GA", stars:5, date:"1 month ago", text:"We got 3 quotes and MT Cruz was the most professional from day one. The hardwood floors in our living room look absolutely stunning. Best home investment we've made." },
  { name:"Roberto L.", loc:"Alpharetta, GA", stars:5, date:"3 weeks ago", text:"Had them redo our entire first floor with LVP. Price was fair, crew was respectful of our space, and the finish quality is top notch. Neighbors have already asked for their contact." },
  { name:"Patricia S.", loc:"Smyrna, GA", stars:5, date:"5 days ago", text:"Staircase refinish came out incredible. Dark walnut, super smooth, no squeaks. They also did our kitchen backsplash the same week. These guys are the real deal." },
  { name:"Michael C.", loc:"Roswell, GA", stars:5, date:"2 months ago", text:"I was nervous about the tile pattern I chose but they nailed it perfectly. Herringbone in the entryway looks high-end. Very detail-oriented team." },
  { name:"Linda & Tom K.", loc:"Atlanta, GA", stars:5, date:"3 months ago", text:"Full bathroom remodel — demo to finish in 4 days. Absolutely beautiful result. The tile selection they guided us to was perfect. Will 100% use again for the master." },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({length:n}).map((_,i) => (
        <svg key={i} className="w-4 h-4 text-[#F5A623]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  );
}

export function Reviews() {
  return (
    <section id="reviews" className="bg-[#F8F6F4] py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div className="mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6"
          initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:0.7}}
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-0.5 bg-[#D4581A]"/>
              <span className="text-xs font-display font-700 tracking-[0.25em] text-[#D4581A] uppercase">Reviews</span>
            </div>
            <h2 className="text-[clamp(2rem,5vw,3.5rem)] font-display font-900 leading-tight tracking-tight text-[#0A0A0A] uppercase">
              What Homeowners Say
            </h2>
          </div>
          {/* Google badge */}
          <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-full shadow-sm border border-[#E0DAD4]">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-display font-900 text-[#0A0A0A]">5.0</span>
                <Stars n={5}/>
              </div>
              <p className="text-[10px] text-[#8C8480] font-body">Based on Google Reviews</p>
            </div>
          </div>
        </motion.div>

        <motion.div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden" whileInView="show" viewport={{once:true,margin:"-60px"}}
          transition={{staggerChildren:0.08}}
        >
          {REVIEWS.map(r => (
            <motion.div key={r.name}
              variants={{hidden:{opacity:0,y:20},show:{opacity:1,y:0,transition:{duration:0.55,ease:[0.22,1,0.36,1] as const}}}}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#E0DAD4] hover:shadow-md transition-shadow duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <Stars n={r.stars}/>
                <span className="text-[10px] text-[#8C8480] font-body">{r.date}</span>
              </div>
              <p className="text-sm text-[#4A4540] font-body leading-relaxed mb-5">&ldquo;{r.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#D4581A]/15 flex items-center justify-center">
                  <span className="text-sm font-display font-800 text-[#D4581A]">{r.name[0]}</span>
                </div>
                <div>
                  <p className="text-sm font-display font-700 text-[#0A0A0A]">{r.name}</p>
                  <p className="text-[11px] text-[#8C8480] font-body">{r.loc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
