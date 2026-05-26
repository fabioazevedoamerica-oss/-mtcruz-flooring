const SERVICES = ["Tile Installation","Hardwood Flooring","Vinyl Flooring","Laminate Flooring","Bathroom Remodeling","Kitchen Backsplash","Staircases"];
const AREAS    = ["Marietta, GA","Atlanta, GA","Kennesaw, GA","Smyrna, GA","Roswell, GA","Alpharetta, GA","Metro Atlanta Area"];
const LINKS    = [["Home","/"],[" Services","#services"],["About","#about"],["Projects","#projects"],["Reviews","#reviews"],["Contact","#contact"]];

export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-14">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <svg width="152" height="38" viewBox="0 0 172 42" fill="none" className="mb-4" aria-label="MT Cruz Flooring">
              <rect x="0" y="5"  width="24" height="4.5" rx="1" fill="#D4581A" transform="rotate(-10 0 5)"/>
              <rect x="0" y="14" width="24" height="4.5" rx="1" fill="rgba(250,250,248,0.8)" transform="rotate(-10 0 14)"/>
              <rect x="0" y="23" width="24" height="4.5" rx="1" fill="#2A7A3B" transform="rotate(-10 0 23)"/>
              <rect x="27" y="3" width="2" height="34" rx="1" fill="white" opacity="0.15"/>
              <text x="35" y="20" fontFamily="Montserrat,sans-serif" fontWeight="800" fontSize="18" letterSpacing="0.05em" fill="white" dominantBaseline="middle">MT CRUZ</text>
              <text x="36" y="35" fontFamily="Montserrat,sans-serif" fontWeight="500" fontSize="8.5" letterSpacing="0.25em" fill="rgba(255,255,255,0.45)" dominantBaseline="middle">FLOORING</text>
              <circle cx="109" cy="35" r="1.8" fill="#D4581A"/>
            </svg>
            <p className="text-sm text-white/45 font-body leading-relaxed mb-5">Premium flooring installation for Georgia homeowners. Licensed, insured, and proud of every project.</p>
            <div className="flex gap-3">
              {[
                {label:"Facebook",  path:"M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"},
                {label:"Instagram", path:"M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M6.5 19.5h11a3 3 0 003-3v-11a3 3 0 00-3-3h-11a3 3 0 00-3 3v11a3 3 0 003 3z"},
                {label:"Google",    path:"M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"},
              ].map(s => (
                <a key={s.label} href="#" aria-label={s.label} className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center hover:border-[#D4581A] hover:bg-[#D4581A]/10 transition-all duration-200">
                  <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.path}/></svg>
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-display font-800 uppercase tracking-[0.2em] text-white/50 mb-5">Services</h4>
            <ul className="space-y-2.5">
              {SERVICES.map(s => <li key={s}><a href="#services" className="text-sm text-white/55 hover:text-white transition-colors font-body">{s}</a></li>)}
            </ul>
          </div>

          {/* Areas */}
          <div>
            <h4 className="text-xs font-display font-800 uppercase tracking-[0.2em] text-white/50 mb-5">Service Areas</h4>
            <ul className="space-y-2.5">
              {AREAS.map(a => <li key={a}><span className="text-sm text-white/55 font-body">{a}</span></li>)}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-display font-800 uppercase tracking-[0.2em] text-white/50 mb-5">Contact</h4>
            <ul className="space-y-3">
              <li><a href="tel:+19432385890" className="flex items-center gap-2 text-sm text-white/55 hover:text-white transition-colors font-body">
                <svg className="w-4 h-4 text-[#D4581A] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                (943) 238-5890
              </a></li>
              <li><a href="mailto:contactmtcruzconstruction@gmail.com" className="flex items-center gap-2 text-sm text-white/55 hover:text-white transition-colors font-body">
                <svg className="w-4 h-4 text-[#D4581A] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                contactmtcruzconstruction@gmail.com
              </a></li>
              <li className="flex items-start gap-2 text-sm text-white/55 font-body">
                <svg className="w-4 h-4 text-[#D4581A] shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                639 Tom Read Dr, Marietta, GA 30062
              </li>
              <li className="pt-2">
                <a href="#contact" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4581A] text-white font-display font-800 text-xs uppercase tracking-wide hover:bg-[#E8722C] transition-all">
                  Free Estimate
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30 font-body">© {new Date().getFullYear()} MT Cruz Flooring. All rights reserved.</p>
          <div className="flex gap-6">
            {LINKS.map(([l,h]) => <a key={l} href={h} className="text-xs text-white/30 hover:text-white/60 transition-colors font-body">{l}</a>)}
          </div>
        </div>
      </div>
    </footer>
  );
}
