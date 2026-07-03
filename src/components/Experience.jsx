import React from 'react';

// Custom icons to avoid Lucide React version compilation issues
const BriefcaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400"><path d="M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>
);

const CalendarIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"/><line x1="16" x2="16" y1="2" y2="6"/><line x1="8" x2="8" y1="2" y2="6"/><line x1="3" x2="21" y1="10" y2="10"/></svg>
);

export default function Experience({ isColorful }) {
  return (
    <section 
      className="bg-black text-white py-28 px-6 md:px-12 flex flex-col items-center justify-center border-b border-[var(--color-graphite)] w-full tech-grid-pattern-dark relative"
      id="experience-section"
    >
      {/* Background soft color glow when colorful */}
      {isColorful && (
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none" />
      )}

      {/* Section Header */}
      <div className="w-full text-center max-w-4xl mb-16 z-10">
        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-ash)] merriweather-small font-bold">
          Section 03 • Engineering Milestones
        </span>
        <h2 className="font-davinci text-4xl md:text-7xl lg:text-[94px] font-medium leading-[0.84] tracking-[-0.85px] uppercase mt-2">
          ENGINEERING WORKLOGS
        </h2>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full max-w-6xl items-stretch z-10">
        
        {/* Left Card: Timeline/Internship Info - Glassmorphism design with modern colors */}
        <div className="glass-panel-dark p-8 flex flex-col gap-6 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all duration-300 highlight-glow">
          <div className="flex justify-between items-start border-b border-white/10 pb-4">
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center gap-2">
                <BriefcaseIcon />
                <h3 className="font-davinci text-2xl font-medium text-white tracking-tight">
                  Full Stack Intern
                </h3>
              </div>
              <p className="font-mono text-xs text-cyan-400 font-bold tracking-wider">
                TAP ACADEMY
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full text-[10px] font-mono merriweather-small">
              <CalendarIcon />
              <span>Feb 2026 – Present</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 font-light text-[var(--color-bone)] leading-relaxed merriweather-small text-xs">
            <p>
              Collaborating in an active Scrum workspace to develop, test, and ship full-stack web applications. Writing optimized relational queries and backend algorithms using Java and Spring Boot.
            </p>
            
            <div className="flex flex-col gap-3 mt-2">
              <h4 className="font-davinci text-sm font-semibold text-white uppercase tracking-wider">Key Contributions</h4>
              <ul className="list-disc pl-5 flex flex-col gap-2 text-[11px] text-slate-300">
                <li>
                  <span className="font-bold text-white">API Integration:</span> Created secure, stateless JSON REST endpoints for catalog transactions and e-learning tracking.
                </li>
                <li>
                  <span className="font-bold text-white">Postman Validations:</span> Built rigorous test collections to validate JSON schemes and response codes.
                </li>
                <li>
                  <span className="font-bold text-white">Database Optimization:</span> Tuned complex SQL joins and indexed MySQL tables to reduce search response latency.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Card: Core Technical Focus - Glassmorphism design with modern colors */}
        <div className="glass-panel-dark p-8 flex flex-col justify-between rounded-2xl border border-white/10 hover:border-orange-500/30 transition-all duration-300 highlight-glow-dark">
          <div className="flex flex-col gap-6">
            <div className="border-b border-white/10 pb-4">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-ash)] font-bold">
                Methodology &amp; Standards
              </span>
              <h3 className="font-davinci text-2xl font-medium mt-1 text-white tracking-tight">
                ARCHITECTURAL FOCUS
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 merriweather-small text-xs">
              <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                <span className="font-mono text-[9px] text-orange-400 font-bold uppercase block mb-1">
                  01 // REST Architectural Style
                </span>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Focusing on stateless client-server interfaces, clean resource representations, and standard HTTP response status codes.
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                <span className="font-mono text-[9px] text-cyan-400 font-bold uppercase block mb-1">
                  02 // Relational Modeling
                </span>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Designing scalable schemas with strict primary/foreign key mappings, indexing profiles, and transaction rollbacks.
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                <span className="font-mono text-[9px] text-green-400 font-bold uppercase block mb-1">
                  03 // Object Relational Mapping
                </span>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Leveraging Hibernate/JPA frameworks for clean POJO mapping, entity mappings, and automated query creations.
                </p>
              </div>

              <div className="bg-white/5 p-4 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                <span className="font-mono text-[9px] text-purple-400 font-bold uppercase block mb-1">
                  04 // Responsive Visuals
                </span>
                <p className="text-[11px] text-slate-300 leading-relaxed">
                  Developing stateful frontend layers in React, maintaining component reusability, and implementing modern style standards.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-white/10 flex justify-between items-center text-[var(--color-ash)] font-mono text-[9px] merriweather-small">
            <span>METHODOLOGY: AGILE SCRUM</span>
            <span>VERIFIED: ACTIVE Intern</span>
          </div>
        </div>

      </div>
    </section>
  );
}
