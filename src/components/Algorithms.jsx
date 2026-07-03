import React from 'react';
import PerspectiveGrid from './PerspectiveGrid';
import SkillBadge from './SkillBadge';

export default function Algorithms({ isColorful }) {
  const coreLanguages = ["Java", "JavaScript", "HTML5 / CSS3"];
  const frontendTech = ["React.js", "Tailwind CSS", "DOM"];
  const backendTech = ["Spring Boot", "Hibernate", "REST APIs"];
  const DBTools = ["MySQL", "Git & GitHub", "Postman"];

  return (
    <section 
      className="bg-black text-white py-28 px-6 md:px-12 flex flex-col items-center justify-center border-b border-[var(--color-graphite)] w-full tech-grid-pattern-dark"
      id="algorithms-section"
    >
      {/* Section Header */}
      <div className="w-full text-center max-w-4xl mb-16">
        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-ash)] merriweather-small font-bold">
          Section 04 • Computational Logic
        </span>
        <h2 className="font-davinci text-4xl md:text-7xl lg:text-[94px] font-medium leading-[0.84] tracking-[-0.85px] uppercase mt-2">
          ALGORITHMIC CAPABILITIES
        </h2>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 w-full max-w-6xl items-stretch">
        
        {/* Column 1: Algorithmic Achievements */}
        <div className="glass-panel-dark p-8 flex flex-col justify-between rounded-xl border border-white/10 highlight-glow merriweather-small text-xs">
          <div className="flex flex-col gap-6">
            <div className="border-b border-[var(--color-graphite)] pb-4">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-ash)] font-bold">
                Problem Solving Metrics
              </span>
              <h3 className="font-davinci text-2xl font-medium mt-2 text-white">
                LeetCode &amp; Portal
              </h3>
            </div>

            <div className="flex flex-col gap-4 font-light text-[var(--color-bone)] leading-relaxed">
              <p>
                Actively training in computer science fundamentals: Data Structures, Algorithms, and logical design.
              </p>
              
              <div className="flex flex-col gap-3 mt-2">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="font-bold text-white">LeetCode Problems</span>
                  <span className="font-mono text-cyan-400 font-bold">300+ Solved</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="font-bold text-white">Tap Academy Portal</span>
                  <span className="font-mono text-orange-400 font-bold">1000+ Challenges</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="font-bold text-white">Key Fields</span>
                  <span className="text-slate-300">Arrays, Strings, HashMaps, Sort/Search</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--color-graphite)] flex justify-between items-center text-[var(--color-ash)] font-mono text-[9px]">
            <span>ENGINE: LOGICAL SOLVER</span>
            <span>VERIFIED: ACTIVE</span>
          </div>
        </div>

        {/* Column 2: 3D Perspective Grid Component */}
        <div className="flex flex-col justify-center items-center">
          <PerspectiveGrid isColorful={isColorful} />
        </div>

        {/* Column 3: Skills Table (Technical Palette) */}
        <div className="glass-panel-dark p-8 flex flex-col justify-between rounded-xl border border-white/10 highlight-glow merriweather-small text-xs">
          <div className="flex flex-col gap-6">
            <div className="border-b border-[var(--color-graphite)] pb-4">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-ash)] font-bold">
                Tech Stack Matrix
              </span>
              <h3 className="font-davinci text-2xl font-medium mt-2 text-white">
                Technical Palette
              </h3>
            </div>

            {/* Skills Badges Grid */}
            <div className="flex flex-col gap-4 text-[10px]">
              <div>
                <h4 className="text-[var(--color-ash)] uppercase tracking-wider mb-2 font-bold font-mono">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {coreLanguages.map((lang, idx) => (
                    <SkillBadge key={idx} name={lang} />
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-[var(--color-ash)] uppercase tracking-wider mb-2 font-bold font-mono">Frontend &amp; Backend</h4>
                <div className="flex flex-wrap gap-2">
                  {frontendTech.concat(backendTech).map((tech, idx) => (
                    <SkillBadge key={idx} name={tech} />
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[var(--color-ash)] uppercase tracking-wider mb-2 font-bold font-mono">Databases &amp; Tools</h4>
                <div className="flex flex-wrap gap-2">
                  {DBTools.map((tool, idx) => (
                    <SkillBadge key={idx} name={tool} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[var(--color-graphite)] flex justify-between items-center text-[var(--color-ash)] font-mono text-[9px]">
            <span>TOTAL STACK ITEMS: 12</span>
            <span>VERIFIED: ACTIVE</span>
          </div>
        </div>

      </div>
    </section>
  );
}
