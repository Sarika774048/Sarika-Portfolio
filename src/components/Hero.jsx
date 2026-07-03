import React, { useRef, useState } from 'react';
import SkillBadge from './SkillBadge';

export default function Hero({ onOpenResume }) {
  const [heroRotation, setHeroRotation] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  const handleHeroMouseMove = (e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
    const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
    setHeroRotation({ x: x * 15, y: -y * 15 });
  };

  const handleHeroMouseLeave = () => {
    setHeroRotation({ x: 0, y: 0 });
  };

  return (
    <section 
      ref={heroRef}
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative flex flex-col lg:flex-row items-center justify-between pt-40 pb-16 px-6 md:px-16 lg:px-24 min-h-[90vh] w-full overflow-hidden border-b border-[var(--color-vellum)] bg-[var(--color-putty)] tech-grid-pattern gap-12"
      id="hero-section"
    >
      {/* Shadow blend backdrop */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[rgba(196,195,182,0.6)] to-transparent pointer-events-none z-0" />

      {/* Left Column: Details & Brand Wordmark */}
      <div className="flex flex-col items-start text-left max-w-xl gap-6 z-10 w-full lg:w-1/2">
        <div className="glass-panel px-3 py-1.5 rounded-md flex items-center gap-2 border border-white/40 merriweather-small text-[9px] font-bold">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[var(--color-ink)]">
            TAP ACADEMY FULL STACK INTERN
          </span>
        </div>
        
        <h1 className="font-davinci text-4xl md:text-5xl lg:text-[52px] font-medium tracking-tight text-[var(--color-ink)] leading-none">
          ENGINEERING APPLICATIONS <br />
          <span className="italic font-light">for the</span> TECH REALM
        </h1>

        <p className="merriweather-small text-xs font-light text-[var(--color-graphite)] leading-relaxed">
          Full Stack Developer specializing in Java microservices, React visual systems, and MySQL databases. Building high-performance software with clean mathematical proportions.
        </p>

        {/* Interactive Skills Highlight Capsules */}
        <div className="flex flex-wrap gap-2 mt-2" id="hero-skills-group">
          {["React.js", "Java", "Spring Boot", "MySQL", "JavaScript", "REST APIs", "DSA"].map((skill, index) => (
            <SkillBadge key={index} name={skill} />
          ))}
        </div>

        {/* Stat & Action Row */}
        <div className="flex flex-wrap items-center gap-8 justify-start mt-4 w-full border-t border-[var(--color-vellum)] pt-6 merriweather-small text-[10px]">
          <div className="flex gap-2">
            <span className="text-[var(--color-graphite)] uppercase tracking-wider">LeetCode Solved:</span>
            <span className="font-bold">300+</span>
          </div>
          <div className="flex gap-2">
            <span className="text-[var(--color-graphite)] uppercase tracking-wider">Academics BE:</span>
            <span className="font-bold">9.55 CGPA</span>
          </div>
          <button 
            onClick={onOpenResume}
            className="bg-[var(--color-ink)] text-[var(--color-paper)] text-xs uppercase tracking-wider px-6 py-3 rounded-full hover:bg-[var(--color-graphite)] hover:scale-105 transition-all duration-200 border-none cursor-pointer merriweather-small"
            id="hero-mint-btn"
          >
            View Resume
          </button>
        </div>

        {/* Miniature cropped signature wordmark absolute to left section base */}
        <div className="hidden lg:block select-none pointer-events-none mt-4">
          <div 
            className="font-davinci text-[120px] font-medium leading-[0.8] tracking-[-3.37px] text-[var(--color-ink)] opacity-10 whitespace-nowrap -ml-4"
          >
            Sarika
          </div>
        </div>
      </div>

      {/* Right Column: 3D Tech Portrait frame and floating items */}
      <div className="relative z-10 w-full lg:w-1/2 flex items-center justify-center min-h-[460px]">
        
        {/* Main 3D projected image card */}
        <div 
          className="relative w-[300px] h-[400px] bg-slate-900 border border-white/20 shadow-2xl rounded-2xl overflow-hidden cursor-pointer select-none transition-all duration-150 ease-out z-10"
          style={{
            transform: `perspective(1000px) rotateY(${heroRotation.x}deg) rotateX(${heroRotation.y}deg)`,
            transformStyle: 'preserve-3d',
            boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
          }}
        >
          {/* Gloss Highlight Overlay */}
          <div className="absolute inset-0 z-20 pointer-events-none bg-gradient-to-tr from-transparent via-white/10 to-transparent" />
          
          {/* User photo */}
          <img 
            src="/sarika_raw.jpg" 
            alt="Sarika N Software Engineer Photo" 
            className="w-full h-full object-cover grayscale brightness-95 contrast-105 hover:grayscale-0 transition-all duration-500 scale-100 hover:scale-105"
            style={{ transform: 'translateZ(10px)' }}
          />

          {/* Micro Tech HUD details */}
          <div 
            className="absolute bottom-4 left-4 right-4 z-20 glass-panel border border-white/20 p-3 rounded-lg text-white merriweather-small"
            style={{ transform: 'translateZ(25px)' }}
          >
            <div className="flex justify-between items-center text-[9px]">
              <span className="tracking-widest text-slate-300">SYS_OPERATIONAL</span>
              <span className="bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded font-bold">ONLINE</span>
            </div>
            <h3 className="font-davinci text-sm mt-1">SARIKA N</h3>
            <p className="text-[8px] text-slate-300 mt-0.5">DEV.PORTFOLIO // v1.0.4</p>
          </div>
        </div>

        {/* Floating Orb 3D Tech Badges (surrounding user photo at varying depth planes) */}
        
        {/* Badge 1: React.js (Front-Right) */}
        <div 
          className="absolute z-20 glass-panel border border-white/40 p-2.5 rounded-xl flex items-center gap-2 text-xs font-medium shadow-lg select-none merriweather-small"
          style={{
            right: '8%',
            top: '12%',
            transform: `translate3d(${heroRotation.x * 1.5}px, ${heroRotation.y * 1.5}px, 50px) scale(1.05)`,
            transition: 'transform 0.15s ease-out'
          }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
          <span>React.js</span>
        </div>

        {/* Badge 2: Spring Boot (Left-Middle) */}
        <div 
          className="absolute z-20 glass-panel border border-white/40 p-2.5 rounded-xl flex items-center gap-2 text-xs font-medium shadow-lg select-none merriweather-small"
          style={{
            left: '6%',
            top: '35%',
            transform: `translate3d(${-heroRotation.x * 2}px, ${-heroRotation.y * 2}px, -30px) scale(0.95)`,
            transition: 'transform 0.15s ease-out'
          }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <span>Spring Boot</span>
        </div>

        {/* Badge 3: Java (Bottom-Right) */}
        <div 
          className="absolute z-20 glass-panel border border-white/40 p-2.5 rounded-xl flex items-center gap-2 text-xs font-medium shadow-lg select-none merriweather-small"
          style={{
            right: '5%',
            bottom: '18%',
            transform: `translate3d(${heroRotation.x * 2.5}px, ${heroRotation.y * 2.5}px, 35px)`,
            transition: 'transform 0.15s ease-out'
          }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-orange-400" />
          <span>Java</span>
        </div>

        {/* Badge 4: LeetCode (Top-Left) */}
        <div 
          className="absolute z-0 glass-panel border border-white/30 p-2.5 rounded-xl flex items-center gap-2 text-xs font-medium shadow-lg select-none merriweather-small"
          style={{
            left: '12%',
            top: '8%',
            transform: `translate3d(${-heroRotation.x * 1.2}px, ${-heroRotation.y * 1.2}px, -15px) scale(0.98)`,
            transition: 'transform 0.15s ease-out'
          }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping absolute opacity-50" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
          <span>DSA 300+</span>
        </div>

        {/* Badge 5: MySQL (Bottom-Left) */}
        <div 
          className="absolute z-20 glass-panel border border-white/40 p-2.5 rounded-xl flex items-center gap-2 text-xs font-medium shadow-lg select-none merriweather-small"
          style={{
            left: '10%',
            bottom: '10%',
            transform: `translate3d(${heroRotation.x * 1.8}px, ${heroRotation.y * 1.8}px, 20px)`,
            transition: 'transform 0.15s ease-out'
          }}
        >
          <div className="w-2.5 h-2.5 rounded-full bg-blue-500" />
          <span>MySQL</span>
        </div>
        
        {/* Tech Grid Rings behind the photo */}
        <div 
          className="absolute w-[440px] h-[440px] rounded-full border border-[var(--color-vellum)] opacity-20 pointer-events-none z-0"
          style={{
            transform: `perspective(1000px) rotateY(${heroRotation.x * 0.3}deg) rotateX(${heroRotation.y * 0.3}deg) translateZ(-50px)`
          }}
        />
        <div 
          className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-[var(--color-graphite)] opacity-15 pointer-events-none z-0"
          style={{
            transform: `perspective(1000px) rotateY(${-heroRotation.x * 0.4}deg) rotateX(${-heroRotation.y * 0.4}deg) translateZ(-80px)`
          }}
        />
      </div>
    </section>
  );
}
