import React from 'react';
import TiltCard from './TiltCard';

export default function Projects({ projects }) {
  return (
    <section 
      className="relative w-full py-28 px-6 md:px-12 flex flex-col items-center justify-center overflow-hidden border-b border-[var(--color-vellum)] min-h-screen"
      id="exhibition-section"
    >
      {/* Full-bleed landscape backdrop */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none z-0" 
        style={{ backgroundImage: `url('/landscape.png')` }}
      />
      
      {/* Shadowed tint overlay for gallery ambience */}
      <div className="absolute inset-0 bg-black/35 pointer-events-none z-0" />

      {/* Headline Glassmorphic Panel */}
      <div className="relative z-10 text-center max-w-lg mb-16 text-white glass-panel-dark p-6 border border-white/10 rounded-xl highlight-glow">
        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-bone)] merriweather-small font-bold">
          Featured Modules
        </span>
        <h2 className="font-davinci text-[26px] font-medium mt-1">
          PRODUCTION WORKSHOPS
        </h2>
        <p className="text-xs text-[var(--color-bone)] opacity-80 mt-2 merriweather-small">
          Demonstrated web architectures built using Java, Spring Boot, and React.js.
        </p>
      </div>

      {/* 3D project cards grid layout - updated to use Apple Glassmorphism styling */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl justify-items-center">
        {projects.map((project, index) => (
          <TiltCard 
            key={index}
            title={project.title}
            tags={project.tags}
            description={project.description}
            footer={project.footer}
            image={project.image}
            id={`project-card-${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
