import React, { useState, useEffect, useRef } from 'react';

// Timeline row container that triggers scroll reveal animation
function TimelineRow({ children, className }) {
  const [isVisible, setIsVisible] = useState(false);
  const rowRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15 }
    );

    if (rowRef.current) {
      observer.observe(rowRef.current);
    }

    return () => {
      if (rowRef.current) {
        observer.unobserve(rowRef.current);
      }
    };
  }, []);

  return (
    <div 
      ref={rowRef}
      className={`${className} reveal-item ${isVisible ? 'is-visible' : ''}`}
    >
      {children}
    </div>
  );
}

// Tech-themed icons
const JavaIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#f89820" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
);

const CodeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
);

const DatabaseIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#a855f7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>
);

const TimelineDot = ({ color = 'bg-cyan-500' }) => (
  <div className="absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-black border-4 border-zinc-800 flex items-center justify-center z-20">
    <div className={`w-2 h-2 rounded-full ${color} animate-pulse`} />
  </div>
);

export default function Experience({ isColorful }) {
  // Java Full Stack Tech Groups
  const backendTech = ['Java', 'JDBC', 'Servlets', 'JSP', 'Hibernate', 'Spring Boot', 'Spring Data JPA', 'Spring Security', 'Spring MVC', 'REST APIs'];
  const frontendTech = ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Tailwind CSS', 'DOM Manipulation'];
  const databaseTools = ['MySQL', 'Git & GitHub', 'Postman', 'VS Code', 'Database Indexing', 'SQL Tuning'];
  const dsaTech = ['Arrays', 'Strings', 'Linked Lists', 'Stacks', 'Queues', 'Binary Trees', 'Binary Search Trees (BST)'];

  return (
    <section 
      className="bg-black/92 text-white py-36 px-6 md:px-12 flex flex-col items-center justify-center border-b border-[var(--color-graphite)] w-full tech-grid-pattern-dark relative min-h-screen"
      id="experience-section"
    >
      {/* Background glow */}
      {isColorful && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none" />
      )}

      {/* Section Header */}
      <div className="w-full text-center max-w-4xl mb-24 z-10">
        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-ash)] merriweather-small font-bold">
          Section 04 • Professional Development
        </span>
        <h2 className="font-davinci text-4xl md:text-7xl lg:text-[94px] font-medium leading-[0.84] tracking-[-0.85px] uppercase mt-2">
          DEVELOPMENT WORKFLOW
        </h2>
        <p className="merriweather-small text-sm text-slate-400 mt-6 max-w-2xl mx-auto leading-relaxed">
          Comprehensive internship training at Tap Academy, focusing deeply on Java Full-Stack architecture, enterprise backend frameworks, relational databases, and algorithmic problem solving.
        </p>
      </div>

      {/* Timeline Layout */}
      <div className="relative w-full max-w-6xl z-10 flex flex-col items-center">
        
        {/* Central Vertical Line */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-500/80 via-purple-500/50 to-orange-500/80 hidden md:block" />

        {/* Timeline Row 1: Java Full Stack Training */}
        <TimelineRow className="flex flex-col md:flex-row items-stretch w-full mb-16 relative">
          {/* Timeline Dot */}
          <div className="hidden md:block">
            <TimelineDot color="bg-cyan-400" />
          </div>

          {/* Left Content Card: Tap Academy Internship */}
          <div className="w-full md:w-1/2 pr-0 md:pr-16 flex justify-end">
            <div className="glass-panel-dark p-8 rounded-2xl border border-white/10 w-full hover:border-cyan-500/40 transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_35px_rgba(6,182,212,0.15)] flex flex-col justify-between experience-timeline-card">
              <div>
                <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-5">
                  <div>
                    <h3 className="font-davinci text-2xl font-medium text-white tracking-tight">
                      Java Full Stack Intern
                    </h3>
                    <p className="font-mono text-xs text-cyan-400 font-bold tracking-wider mt-1 uppercase">
                      Tap Academy, Bangalore
                    </p>
                  </div>
                  <span className="text-[10px] font-mono bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-3 py-1.5 rounded-full merriweather-small font-bold">
                    Feb 2026 – Present
                  </span>
                </div>

                <p className="merriweather-small text-xs font-light text-slate-300 leading-relaxed mb-6">
                  Immersive engineering internship program focused on building enterprise-grade Java web applications. Mastered model-view-controller designs, object-relational mapping patterns, stateless API design, and database optimizations.
                </p>

                <div className="flex flex-col gap-4 mt-2">
                  <div className="flex items-center gap-2">
                    <JavaIcon />
                    <span className="font-davinci text-sm font-bold text-white uppercase tracking-wider">Enterprise Backend Development</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed -mt-2">
                    Built stateless APIs, database queries, and secured endpoints using Java and Spring Boot.
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex justify-between items-center text-zinc-500 font-mono text-[9px]">
                <span>FOCUS: ENTERPRISE JAVA</span>
                <span>STATUS: ACTIVE INTERN</span>
              </div>
            </div>
          </div>

          {/* Right Empty Space for Desktop */}
          <div className="w-full md:w-1/2 pl-0 md:pl-16 hidden md:block" />
        </TimelineRow>

        {/* Timeline Row 2: Technologies Acquired */}
        <TimelineRow className="flex flex-col md:flex-row items-stretch w-full mb-16 relative">
          {/* Timeline Dot */}
          <div className="hidden md:block">
            <TimelineDot color="bg-purple-400" />
          </div>

          {/* Left Empty Space for Desktop */}
          <div className="w-full md:w-1/2 pr-0 md:pr-16 hidden md:block" />

          {/* Right Content Card: Technology Groups */}
          <div className="w-full md:w-1/2 pl-0 md:pl-16">
            <div className="glass-panel-dark p-8 rounded-2xl border border-white/10 w-full hover:border-purple-500/40 transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_35px_rgba(168,85,247,0.15)] experience-timeline-card experience-timeline-card-purple">
              <div className="border-b border-white/10 pb-4 mb-5">
                <h3 className="font-davinci text-2xl font-medium text-white tracking-tight">
                  Technologies Learned
                </h3>
                <p className="font-mono text-xs text-purple-400 font-bold tracking-wider mt-1 uppercase">
                  Curriculum &amp; Hands-on Stack
                </p>
              </div>

              <div className="flex flex-col gap-5 merriweather-small text-xs">
                <div>
                  <h4 className="text-[10px] text-cyan-400 uppercase tracking-widest font-mono font-bold mb-2">Backend Engineering</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {backendTech.map((tech, idx) => (
                      <span key={idx} className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded-md text-[10px] font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] text-orange-400 uppercase tracking-widest font-mono font-bold mb-2">Frontend visualizer</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {frontendTech.map((tech, idx) => (
                      <span key={idx} className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded-md text-[10px] font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] text-purple-400 uppercase tracking-widest font-mono font-bold mb-2">Databases &amp; Operations</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {databaseTools.map((tech, idx) => (
                      <span key={idx} className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded-md text-[10px] font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TimelineRow>

        {/* Timeline Row 3: DSA Focus */}
        <TimelineRow className="flex flex-col md:flex-row items-stretch w-full relative">
          {/* Timeline Dot */}
          <div className="hidden md:block">
            <TimelineDot color="bg-orange-400" />
          </div>

          {/* Left Content Card: DSA Curriculum */}
          <div className="w-full md:w-1/2 pr-0 md:pr-16 flex justify-end">
            <div className="glass-panel-dark p-8 rounded-2xl border border-white/10 w-full hover:border-orange-500/40 transition-all duration-300 shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:shadow-[0_0_35px_rgba(249,115,22,0.15)] flex flex-col justify-between experience-timeline-card experience-timeline-card-orange">
              <div>
                <div className="flex justify-between items-start border-b border-white/10 pb-4 mb-5">
                  <div>
                    <h3 className="font-davinci text-2xl font-medium text-white tracking-tight">
                      Data Structures &amp; Algorithms
                    </h3>
                    <p className="font-mono text-xs text-orange-400 font-bold tracking-wider mt-1 uppercase">
                      Problem Solving Core
                    </p>
                  </div>
                  <span className="text-[10px] font-mono bg-orange-500/10 border border-orange-500/20 text-orange-400 px-3 py-1.5 rounded-full merriweather-small font-bold">
                    Core Curriculum
                  </span>
                </div>

                <p className="merriweather-small text-xs font-light text-slate-300 leading-relaxed mb-5">
                  Trained rigorously in fundamental data structures to build efficient algorithmic solution models and analyze runtime complexity (Big O).
                </p>

                <div>
                  <h4 className="text-[10px] text-orange-400 uppercase tracking-widest font-mono font-bold mb-2.5">Key Data Structures Taught</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {dsaTech.map((tech, idx) => (
                      <span key={idx} className="bg-zinc-900 border border-zinc-800 text-zinc-300 px-2.5 py-1 rounded-md text-[10px] font-mono">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-4 mt-6">
                  <div className="flex items-center gap-2">
                    <CodeIcon />
                    <span className="font-davinci text-sm font-bold text-white uppercase tracking-wider">Algorithmic Achievements</span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed -mt-2">
                    Solved 300+ LeetCode problems and completed 1000+ programming assignments on the training portal.
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10 flex justify-between items-center text-zinc-500 font-mono text-[9px]">
                <span>FOCUS: DSA &amp; LOGIC</span>
                <span>VERIFIED: COMPLETE</span>
              </div>
            </div>
          </div>

          {/* Right Empty Space for Desktop */}
          <div className="w-full md:w-1/2 pl-0 md:pl-16 hidden md:block" />
        </TimelineRow>

      </div>
    </section>
  );
}
