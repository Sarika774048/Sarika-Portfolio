import React from 'react';

export default function Header({ onOpenResume, onScrollTo }) {
  return (
    <header className="fixed top-4 left-4 right-4 h-24 px-6 md:px-12 flex justify-between items-center glass-panel rounded-2xl z-50 transition-all duration-300">
      {/* Monogram Logo & Title */}
      <div 
        className="flex items-center gap-3 select-none cursor-pointer"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        id="header-monogram-container"
      >
        <div className="w-9 h-9 rounded-full border border-[var(--color-ink)] flex items-center justify-center font-davinci text-xl font-bold">
          S
        </div>
        <span className="font-davinci text-base font-semibold tracking-wide uppercase hidden sm:inline-block">
          Sarika N
        </span>
      </div>
      
      {/* Center Navigation Links (using Merriweather font class) */}
      <nav className="hidden md:flex items-center gap-8 text-[11px] uppercase tracking-wider font-semibold merriweather-small">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="hover:text-[var(--color-graphite)] cursor-pointer bg-transparent border-none py-1 transition-colors duration-200"
        >
          Home
        </button>
        <button 
          onClick={() => onScrollTo('exhibition-section')} 
          className="hover:text-[var(--color-graphite)] cursor-pointer bg-transparent border-none py-1 transition-colors duration-200"
        >
          Projects
        </button>
        <button 
          onClick={() => onScrollTo('experience-section')} 
          className="hover:text-[var(--color-graphite)] cursor-pointer bg-transparent border-none py-1 transition-colors duration-200"
        >
          Experience
        </button>
        <button 
          onClick={() => onScrollTo('algorithms-section')} 
          className="hover:text-[var(--color-graphite)] cursor-pointer bg-transparent border-none py-1 transition-colors duration-200"
        >
          Algorithms
        </button>
        <button 
          onClick={() => onScrollTo('credentials-section')} 
          className="hover:text-[var(--color-graphite)] cursor-pointer bg-transparent border-none py-1 transition-colors duration-200"
        >
          Credentials
        </button>
        <button 
          onClick={() => onScrollTo('contact-section')} 
          className="hover:text-[var(--color-graphite)] cursor-pointer bg-transparent border-none py-1 transition-colors duration-200"
        >
          Contact
        </button>
      </nav>

      {/* Action Button (using Merriweather font class) */}
      <button 
        onClick={onOpenResume}
        className="font-semibold uppercase tracking-wider text-[var(--color-paper)] bg-[var(--color-ink)] px-5 py-2.5 rounded-full hover:bg-[var(--color-graphite)] hover:scale-105 transition-all duration-200 cursor-pointer border-none merriweather-small text-[10px]"
        id="nav-resume-link"
      >
        Resume
      </button>
    </header>
  );
}
