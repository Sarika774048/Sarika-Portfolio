import React from 'react';

// Custom icons
const AcademicCapIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-600">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>
  </svg>
);

const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-600">
    <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
  </svg>
);

const TrophyIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-amber-600">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
  </svg>
);

export default function Credentials() {
  const dsaHighlights = ['Arrays', 'Strings', 'HashMaps', 'Linked Lists', 'Stacks', 'Queues', 'Binary Trees', 'BST', 'Sorting', 'Searching'];

  return (
    <section 
      className="bg-[var(--color-putty)] py-36 px-6 md:px-12 flex flex-col items-center border-b border-[var(--color-vellum)] w-full tech-grid-pattern min-h-screen"
      id="credentials-section"
    >
      {/* Section Title */}
      <div className="w-full text-center max-w-4xl mb-24">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-graphite)] merriweather-small font-bold">
          Section 05 • Education & Achievements
        </span>
        <h2 className="font-davinci text-4xl md:text-7xl lg:text-[94px] font-medium leading-[0.84] tracking-[-0.85px] uppercase mt-2">
          ACADEMIC FOUNDATION
        </h2>
        <p className="merriweather-small text-sm text-[var(--color-graphite)] mt-6 max-w-2xl mx-auto leading-relaxed">
          A strong academic background in Computer Science, complemented by rigorous problem-solving practice and continuous skill development.
        </p>
      </div>

      {/* 3 Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-7xl justify-items-center">
        
        {/* Card 1: BCET BE */}
        <div className="glass-panel p-10 flex flex-col items-center text-center max-w-[390px] w-full gap-8 rounded-2xl border border-white/70 shadow-[0_20px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.22)] hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300 academic-card" id="vignette-1">
          <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center">
            <AcademicCapIcon />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-davinci text-2xl font-semibold text-black leading-snug">
              Bangalore College of Engineering &amp; Technology
            </h3>
            <p className="font-mono text-[11px] text-[var(--color-graphite)] uppercase tracking-wider font-bold">
              Bachelor of Engineering
            </p>
          </div>
          <div className="flex flex-col items-center gap-2.5 merriweather-small text-sm w-full bg-white/30 py-4 px-6 rounded-xl border border-white/40">
            <p className="font-bold text-black uppercase tracking-wide text-xs">
              Computer Science &amp; Engineering
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-3xl font-davinci font-bold text-black">9.55</span>
              <span className="text-[var(--color-graphite)] text-[10px] uppercase tracking-wider font-bold">CGPA</span>
            </div>
            <span className="text-[var(--color-graphite)] text-[11px] font-mono mt-1">2022 – 2026</span>
          </div>
        </div>

        {/* Card 2: LeetCode/DSA */}
        <div className="glass-panel p-10 flex flex-col items-center text-center max-w-[390px] w-full gap-8 rounded-2xl border border-white/70 shadow-[0_20px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.22)] hover:border-orange-500/40 hover:-translate-y-1 transition-all duration-300 academic-card academic-card-orange" id="vignette-2">
          <div className="w-16 h-16 rounded-full bg-orange-500/10 border border-orange-500/30 flex items-center justify-center">
            <CodeIcon />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-davinci text-2xl font-semibold text-black leading-snug">
              Algorithmic Proficiency
            </h3>
            <p className="font-mono text-[11px] text-[var(--color-graphite)] uppercase tracking-wider font-bold">
              DSA Problem Solving
            </p>
          </div>
          <div className="flex flex-col items-center gap-4 merriweather-small text-sm w-full bg-white/30 py-4 px-6 rounded-xl border border-white/40">
            <div className="flex items-center justify-between w-full px-2">
              <div className="flex flex-col items-center">
                <span className="text-3xl font-davinci font-bold text-black">300+</span>
                <span className="text-[var(--color-graphite)] text-[9px] uppercase tracking-wider font-bold">LeetCode</span>
              </div>
              <div className="w-px h-10 bg-black/10" />
              <div className="flex flex-col items-center">
                <span className="text-3xl font-davinci font-bold text-black">1000+</span>
                <span className="text-[var(--color-graphite)] text-[9px] uppercase tracking-wider font-bold">Tap Academy</span>
              </div>
            </div>
          </div>

          {/* DSA List */}
          <div className="w-full border-t border-black/10 pt-5 flex flex-wrap gap-2 justify-center">
            {dsaHighlights.map((topic, i) => (
              <span key={i} className="px-2.5 py-1 rounded-full bg-zinc-950 text-white border border-zinc-800 text-[9px] font-mono font-bold uppercase tracking-wider">
                {topic}
              </span>
            ))}
          </div>
        </div>

        {/* Card 3: BES PUC */}
        <div className="glass-panel p-10 flex flex-col items-center text-center max-w-[390px] w-full gap-8 rounded-2xl border border-white/70 shadow-[0_20px_40px_rgba(0,0,0,0.12)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.22)] hover:border-amber-500/40 hover:-translate-y-1 transition-all duration-300 academic-card academic-card-amber" id="vignette-3">
          <div className="w-16 h-16 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
            <TrophyIcon />
          </div>
          <div className="flex flex-col gap-3">
            <h3 className="font-davinci text-2xl font-semibold text-black leading-snug">
              Bharath Education Society
            </h3>
            <p className="font-mono text-[11px] text-[var(--color-graphite)] uppercase tracking-wider font-bold">
              Pre-University College
            </p>
          </div>
          <div className="flex flex-col items-center gap-2.5 merriweather-small text-sm w-full bg-white/30 py-4 px-6 rounded-xl border border-white/40">
            <p className="font-bold text-black uppercase tracking-wide text-xs">
              Science Stream (PCMB)
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-3xl font-davinci font-bold text-black">95%</span>
              <span className="text-[var(--color-graphite)] text-[10px] uppercase tracking-wider font-bold">Score</span>
            </div>
            <span className="text-[var(--color-graphite)] text-[11px] font-mono mt-1">2020 – 2022</span>
          </div>
        </div>

      </div>
    </section>
  );
}
