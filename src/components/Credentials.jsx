import React from 'react';

export default function Credentials() {
  return (
    <section 
      className="bg-[var(--color-putty)] py-28 px-6 md:px-12 flex flex-col items-center border-b border-[var(--color-vellum)] w-full tech-grid-pattern"
      id="credentials-section"
    >
      {/* Section Title */}
      <div className="w-full text-center max-w-4xl mb-16">
        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-graphite)] merriweather-small font-bold">
          Section 04 • Education &amp; Metrics
        </span>
        <h2 className="font-davinci text-4xl md:text-7xl lg:text-[94px] font-medium leading-[0.84] tracking-[-0.85px] uppercase mt-2">
          ACADEMIC MILESTONES
        </h2>
      </div>

      {/* 3 Column Circular Vignette Grid - styled glassmorphic panels */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-6xl justify-items-center">
        
        {/* Vignette 1: BCET BE */}
        <div className="glass-panel p-6 flex flex-col items-center text-center max-w-[300px] gap-6 rounded-xl border border-white/50 highlight-glow-dark" id="vignette-1">
          <h3 className="font-davinci text-subheading leading-snug h-16 flex items-center justify-center">
            Bangalore College of Engineering &amp; Technology
          </h3>
          <div className="w-[180px] h-[180px] rounded-full overflow-hidden border border-[var(--color-vellum)] shadow-md">
            <img 
              src="/still_life.png" 
              alt="BCET Academic Credential Still Life Crop" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 scale-105 hover:scale-100"
            />
          </div>
          <div className="flex flex-col items-center gap-2 merriweather-small text-[10px]">
            <p className="uppercase text-[var(--color-graphite)] font-bold">
              BE Computer Science • CGPA: 9.55
            </p>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full border border-[var(--color-ink)] flex items-center justify-center font-mono text-[6px]">1</span>
              <span className="w-3 h-3 rounded-full border border-[var(--color-ink)] flex items-center justify-center font-mono text-[6px]">2</span>
              <span className="w-3 h-3 rounded-full border border-[var(--color-ink)] bg-[var(--color-ink)] flex items-center justify-center font-mono text-[6px]"></span>
            </div>
          </div>
        </div>

        {/* Vignette 2: LeetCode/DSA */}
        <div className="glass-panel p-6 flex flex-col items-center text-center max-w-[300px] gap-6 rounded-xl border border-white/50 highlight-glow-dark" id="vignette-2">
          <h3 className="font-davinci text-subheading leading-snug h-16 flex items-center justify-center">
            Algorithmic Proficiency &amp; Problem Solving
          </h3>
          <div className="w-[180px] h-[180px] rounded-full overflow-hidden border border-[var(--color-vellum)] shadow-md">
            <img 
              src="/sketch.png" 
              alt="LeetCode Performance Codex Study Crop" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 scale-105 hover:scale-100"
            />
          </div>
          <div className="flex flex-col items-center gap-2 merriweather-small text-[10px]">
            <p className="uppercase text-[var(--color-graphite)] font-bold">
              300+ LeetCode / 1000+ TapAcademy
            </p>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full border border-[var(--color-ink)] flex items-center justify-center font-mono text-[6px]">1</span>
              <span className="w-3 h-3 rounded-full border border-[var(--color-ink)] bg-[var(--color-ink)] flex items-center justify-center font-mono text-[6px]"></span>
              <span className="w-3 h-3 rounded-full border border-[var(--color-ink)] flex items-center justify-center font-mono text-[6px]">2</span>
            </div>
          </div>
        </div>

        {/* Vignette 3: BES PUC */}
        <div className="glass-panel p-6 flex flex-col items-center text-center max-w-[300px] gap-6 rounded-xl border border-white/50 highlight-glow-dark" id="vignette-3">
          <h3 className="font-davinci text-subheading leading-snug h-16 flex items-center justify-center">
            Bharath Education Society Pre-University
          </h3>
          <div className="w-[180px] h-[180px] rounded-full overflow-hidden border border-[var(--color-vellum)] shadow-md">
            <img 
              src="/landscape.png" 
              alt="BES PUC Landscape Crop" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 scale-105 hover:scale-100"
            />
          </div>
          <div className="flex flex-col items-center gap-2 merriweather-small text-[10px]">
            <p className="uppercase text-[var(--color-graphite)] font-bold">
              Score: 95% • Class of 2020-2022
            </p>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full border border-[var(--color-ink)] bg-[var(--color-ink)] flex items-center justify-center font-mono text-[6px]"></span>
              <span className="w-3 h-3 rounded-full border border-[var(--color-ink)] flex items-center justify-center font-mono text-[6px]">1</span>
              <span className="w-3 h-3 rounded-full border border-[var(--color-ink)] flex items-center justify-center font-mono text-[6px]">2</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
