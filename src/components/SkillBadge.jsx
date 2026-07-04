import React from 'react';

export default function SkillBadge({ name, level }) {
  // Map tech stack to neon glow classes with high-contrast text
  const colorMap = {
    'React.js': 'border-cyan-500/40 text-cyan-400 shadow-cyan-500/10',
    'Java': 'border-orange-500/40 text-orange-400 shadow-orange-500/10',
    'Spring Boot': 'border-green-500/40 text-green-400 shadow-green-500/10',
    'MySQL': 'border-blue-500/40 text-blue-400 shadow-blue-500/10',
    'JavaScript': 'border-yellow-500/45 text-yellow-400 shadow-yellow-500/10',
    'REST APIs': 'border-purple-500/40 text-purple-400 shadow-purple-500/10',
    'DSA': 'border-red-500/40 text-rose-400 shadow-red-500/10',
    'Hibernate': 'border-amber-500/35 text-amber-300 shadow-amber-500/10',
    'Spring Security': 'border-emerald-500/40 text-emerald-400 shadow-emerald-500/10',
    'Spring Data JPA': 'border-teal-500/40 text-teal-400 shadow-teal-500/10',
    'JDBC': 'border-rose-500/40 text-rose-400 shadow-rose-500/10',
    'Servlets': 'border-indigo-500/40 text-indigo-400 shadow-indigo-500/10',
    'JSP': 'border-red-500/40 text-red-400 shadow-red-500/10',
    'Spring MVC': 'border-pink-500/40 text-pink-400 shadow-pink-500/10',
  };

  const styleClass = colorMap[name] || 'border-zinc-700 text-zinc-300 shadow-zinc-500/5';

  return (
    <div className={`relative px-4 py-2.5 rounded-xl bg-zinc-950/90 ${styleClass} border backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-115 active:scale-95 flex items-center gap-2.5 group cursor-default`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse group-hover:scale-125 transition-transform duration-300" />
      <span className="font-bold text-[11px] tracking-widest uppercase font-helvetica-now">{name}</span>
      {level && <span className="text-[8px] font-mono opacity-70">({level})</span>}
    </div>
  );
}
