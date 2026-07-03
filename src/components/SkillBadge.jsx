import React from 'react';

export default function SkillBadge({ name, level }) {
  // Map tech stack to neon glow colors
  const colorMap = {
    'React.js': 'from-cyan-500/20 to-blue-500/10 border-cyan-500/35 text-cyan-400 shadow-cyan-500/10',
    'Java': 'from-orange-500/20 to-red-500/10 border-orange-500/35 text-orange-400 shadow-orange-500/10',
    'Spring Boot': 'from-green-500/20 to-emerald-500/10 border-green-500/35 text-green-400 shadow-green-500/10',
    'MySQL': 'from-blue-500/20 to-indigo-500/10 border-blue-500/35 text-blue-400 shadow-blue-500/10',
    'JavaScript': 'from-yellow-500/20 to-amber-500/10 border-yellow-500/35 text-yellow-400 shadow-yellow-500/10',
    'REST APIs': 'from-purple-500/20 to-pink-500/10 border-purple-500/35 text-purple-400 shadow-purple-500/10',
    'DSA': 'from-red-500/20 to-rose-500/10 border-red-500/35 text-rose-400 shadow-rose-500/10',
  };

  const styleClass = colorMap[name] || 'from-white/10 to-white/5 border-white/20 text-white shadow-white/5';

  return (
    <div className={`relative px-4 py-2 rounded-xl bg-gradient-to-br ${styleClass} border backdrop-blur-md shadow-lg transition-all duration-300 hover:scale-110 active:scale-95 flex items-center gap-2 group cursor-default`}>
      <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse group-hover:scale-125 transition-transform duration-300" />
      <span className="font-semibold text-xs tracking-wide uppercase font-helvetica-now">{name}</span>
      {level && <span className="text-[8px] font-mono opacity-60">({level})</span>}
    </div>
  );
}
