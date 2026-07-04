import React, { useRef, useState } from 'react';

export default function TiltCard({ title, tags, description, footer, id, image, github }) {
  const cardRef = useRef(null);
  const [style, setStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
    transition: 'transform 0.5s ease-out'
  });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = (e.clientX - rect.left - width / 2) / (width / 2);
    const mouseY = (e.clientY - rect.top - height / 2) / (height / 2);

    const maxTiltX = 10; 
    const maxTiltY = 10; 

    const rotateX = -mouseY * maxTiltX;
    const rotateY = mouseX * maxTiltY;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      transition: 'transform 0.1s ease-out'
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
      transition: 'transform 0.5s ease-out'
    });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="glass-panel-dark w-full max-w-[360px] min-h-[460px] p-5 flex flex-col justify-between select-none smooth-transition cursor-pointer relative highlight-glow rounded-2xl border border-white/10 project-tilt-card"
      style={style}
      id={id || `tilt-card-${title.toLowerCase().replace(/\s+/g, '-')}`}
    >
      {/* Gloss overlay effect */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] rounded-2xl"
        style={{
          background: 'radial-gradient(circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(255,255,255,0.8) 0%, transparent 60%)'
        }}
      />
      
      {/* 3D Pop Out Contents */}
      <div 
        className="flex flex-col gap-4"
        style={{ transform: 'translateZ(30px)', transformStyle: 'preserve-3d' }}
      >
        {/* Project Image */}
        {image && (
          <div className="w-full h-44 rounded-xl overflow-hidden border border-white/10 relative">
            <img 
              src={image} 
              alt={title} 
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
          </div>
        )}

        <div className="flex justify-between items-center border-b border-[var(--color-graphite)] pb-3">
          <span className="font-mono text-[9px] uppercase tracking-wider text-[var(--color-ash)] font-bold">
            Project Module
          </span>
          <div className="flex flex-wrap gap-1.5 justify-end">
            {tags.map((tag, i) => (
              <span 
                key={i} 
                className="font-mono text-[9px] bg-white/5 border border-white/10 px-2 py-0.5 rounded-full text-cyan-400 font-bold"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-1">
          <h3 className="font-davinci text-[20px] font-medium tracking-tight text-white leading-tight">
            {title}
          </h3>
          <p className="font-helvetica-now text-[11px] text-[var(--color-bone)] leading-relaxed font-light mt-1 merriweather-small">
            {description}
          </p>
        </div>
      </div>

      <div 
        className="flex justify-between items-center mt-4 pt-3 border-t border-[var(--color-graphite)]"
        style={{ transform: 'translateZ(15px)' }}
      >
        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-paper)] font-bold">
          {footer || 'VIEW PROJECT'}
        </span>
        {github && (
          <a 
            href={github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-cyan-400 hover:text-white transition-colors text-[10px] font-mono font-bold uppercase tracking-wider z-20"
            onClick={(e) => e.stopPropagation()}
          >
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <span>GitHub</span>
          </a>
        )}
      </div>
    </div>
  );
}
