import React, { useRef, useState } from 'react';

export default function TiltCard({ title, tags, description, footer, id, image }) {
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
      className="glass-panel-dark w-full max-w-[360px] min-h-[460px] p-5 flex flex-col justify-between select-none smooth-transition cursor-pointer relative highlight-glow rounded-2xl border border-white/10"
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
        className="flex justify-between items-end mt-4 pt-3 border-t border-[var(--color-graphite)]"
        style={{ transform: 'translateZ(15px)' }}
      >
        <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-paper)] font-bold">
          {footer || 'VIEW PROJECT'}
        </span>
        <span className="font-mono text-[10px] text-[var(--color-ash)]">
          S-P.03
        </span>
      </div>
    </div>
  );
}
