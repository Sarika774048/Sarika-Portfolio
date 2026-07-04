import React from 'react';
import PerspectiveGrid from './PerspectiveGrid';

export default function Algorithms({ isColorful }) {
  const dsaStructures = ["Arrays", "Strings", "HashMaps", "Linked Lists", "Stacks", "Queues", "Binary Trees", "BST"];
  const dsaTechniques = ["Two Pointers", "Sliding Window", "Binary Search", "DFS / BFS", "Recursion", "Sorting"];

  return (
    <section 
      className="bg-black/92 text-white py-36 px-6 md:px-12 flex flex-col items-center justify-center border-b border-[var(--color-graphite)] w-full tech-grid-pattern-dark min-h-screen"
      id="algorithms-section"
    >
      {/* Section Header */}
      <div className="w-full text-center max-w-5xl mb-20">
        <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-ash)] merriweather-small font-bold">
          Section 06 • Computational Logic
        </span>
        <h2 className="font-davinci text-4xl md:text-7xl lg:text-[94px] font-medium leading-[0.84] tracking-[-0.85px] uppercase mt-2">
          ALGORITHMIC CAPABILITIES
        </h2>
        <p className="merriweather-small text-sm text-slate-400 mt-6 max-w-2xl mx-auto leading-relaxed">
          Trained in optimizing space and time complexity. Highlighting problem-solving proficiency across fundamental data structures and algorithmic designs.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 w-full max-w-7xl items-stretch">
        
        {/* Column 1: Algorithmic Achievements */}
        <div className="glass-panel-dark p-8 md:p-10 flex flex-col justify-between rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(6,182,212,0.1)] merriweather-small algo-card">
          <div className="flex flex-col gap-8">
            <div className="border-b border-[var(--color-graphite)] pb-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-ash)] font-bold">
                Problem Solving Metrics
              </span>
              <h3 className="font-davinci text-3xl font-medium mt-2 text-white">
                LeetCode &amp; Portal
              </h3>
            </div>

            <div className="flex flex-col gap-6 text-sm font-light text-[var(--color-bone)] leading-relaxed">
              <p className="text-slate-300">
                Actively training in computer science fundamentals: analysis of algorithm complexities, space-time trade-offs, and logical system flows.
              </p>
              
              <div className="flex flex-col gap-4 mt-2">
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="font-bold text-white text-[13px]">LeetCode Problems</span>
                  <span className="font-mono text-cyan-400 font-bold text-base">300+ Solved</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="font-bold text-white text-[13px]">Tap Academy Portal</span>
                  <span className="font-mono text-orange-400 font-bold text-base">1000+ Challenges</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-2">
                  <span className="font-bold text-white text-[13px]">Complexity Focus</span>
                  <span className="text-slate-300 text-xs font-mono">O(N log N) / O(1) Space</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-8 border-t border-[var(--color-graphite)] flex justify-between items-center text-[var(--color-ash)] font-mono text-[10px]">
            <span>ENGINE: LOGICAL SOLVER</span>
            <span>VERIFIED: ACTIVE</span>
          </div>
        </div>

        {/* Column 2: 3D Perspective Grid Component */}
        <div className="flex flex-col justify-center items-center w-full min-h-[380px]">
          <PerspectiveGrid isColorful={isColorful} />
        </div>

        {/* Column 3: Data Structures & Algorithms index */}
        <div className="glass-panel-dark p-8 md:p-10 flex flex-col justify-between rounded-2xl border border-white/10 hover:border-orange-500/30 transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.6)] hover:shadow-[0_0_35px_rgba(249,115,22,0.1)] merriweather-small algo-card algo-card-orange">
          <div className="flex flex-col gap-8">
            <div className="border-b border-[var(--color-graphite)] pb-4">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-ash)] font-bold">
                Logic Architecture
              </span>
              <h3 className="font-davinci text-3xl font-medium mt-2 text-white">
                DSA Index
              </h3>
            </div>

            {/* DSA structure details */}
            <div className="flex flex-col gap-6 text-sm">
              <div>
                <h4 className="text-[var(--color-ash)] uppercase tracking-wider mb-3 font-bold font-mono text-[10px]">Data Structures</h4>
                <div className="flex flex-wrap gap-2">
                  {dsaStructures.map((structure, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-cyan-400 font-bold shadow-md">
                      {structure}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-[var(--color-ash)] uppercase tracking-wider mb-3 font-bold font-mono text-[10px]">Algorithmic Patterns</h4>
                <div className="flex flex-wrap gap-2">
                  {dsaTechniques.map((pattern, idx) => (
                    <span key={idx} className="px-3 py-1.5 rounded-lg bg-zinc-950 border border-zinc-800 text-[11px] font-mono text-orange-400 font-bold shadow-md">
                      {pattern}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="pt-6 mt-8 border-t border-[var(--color-graphite)] flex justify-between items-center text-[var(--color-ash)] font-mono text-[10px]">
            <span>VERIFIED SKILLSETS</span>
            <span>ACTIVE SOLVER</span>
          </div>
        </div>

      </div>
    </section>
  );
}
