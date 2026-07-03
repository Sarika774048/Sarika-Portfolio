import React, { useState } from 'react';
import TechGlobe from './TechGlobe';

export default function ContactForm({ isColorful }) {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', message: '' });
    }, 3000);
  };

  return (
    <section 
      className="bg-black text-white py-28 px-6 md:px-12 flex flex-col items-center justify-center border-t border-[var(--color-graphite)] w-full tech-grid-pattern-dark relative"
      id="contact-section"
    >
      <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-12 items-center justify-between z-10">
        
        {/* Left Column: Glassmorphic Contact Form */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--color-ash)] merriweather-small font-bold">
              Secure Communications
            </span>
            <h2 className="font-davinci text-4xl md:text-5xl font-medium tracking-tight text-white leading-none">
              ESTABLISH CONNECT
            </h2>
            <p className="text-xs text-[var(--color-bone)] opacity-80 mt-1 merriweather-small leading-relaxed">
              Submit your credentials and message packet. The node will process your request under 50ms.
            </p>
          </div>

          {submitted ? (
            <div className="glass-panel-dark border border-green-500/30 p-8 rounded-2xl flex flex-col gap-2 text-center items-center justify-center h-[340px] highlight-glow">
              <span className="flex h-3 w-3 relative mb-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <h3 className="font-davinci text-lg text-white">Transmission Successful</h3>
              <p className="merriweather-small text-[10px] text-green-400 font-bold uppercase tracking-wider">
                PACKET_DELIVERED // ACK_RECEIVED
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="glass-panel-dark p-8 rounded-2xl border border-white/10 flex flex-col gap-5 highlight-glow">
              <div className="flex flex-col gap-1.5 merriweather-small text-[10px]">
                <label className="text-slate-300 uppercase tracking-widest font-bold">Your Name</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Leonardo"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all duration-300 w-full"
                />
              </div>

              <div className="flex flex-col gap-1.5 merriweather-small text-[10px]">
                <label className="text-slate-300 uppercase tracking-widest font-bold">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. user@domain.com"
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all duration-300 w-full"
                />
              </div>

              <div className="flex flex-col gap-1.5 merriweather-small text-[10px]">
                <label className="text-slate-300 uppercase tracking-widest font-bold">Message Packet</label>
                <textarea 
                  rows="4"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Specify details..."
                  className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-white/40 focus:bg-white/10 transition-all duration-300 w-full resize-none"
                />
              </div>

              <button 
                type="submit"
                className="mt-2 bg-white text-black font-helvetica-now text-xs font-semibold uppercase tracking-wider py-3 rounded-full hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer border-none merriweather-small"
              >
                Send Packet
              </button>
            </form>
          )}
        </div>

        {/* Right Column: Global Edge Network description & 3D TechGlobe */}
        <div className="w-full lg:w-1/2 flex flex-col gap-6 text-left relative">
          
          <div className="glass-panel-dark border border-white/10 p-2.5 rounded-full flex items-center gap-2 w-fit merriweather-small text-[9px] font-bold">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse tech-badge-dot" />
            <span className="text-slate-200">Global System Operational</span>
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-davinci text-4xl md:text-5xl font-medium tracking-tight leading-none text-white">
              Global Edge <br />
              <span className={isColorful ? 'text-cyan-400' : 'text-slate-300'}>Network</span>
            </h3>
            <p className="merriweather-small text-xs font-light text-slate-300 leading-relaxed max-w-lg">
              Deployed across 150+ points of presence worldwide. Your data served from the nearest node in under 50ms. Drag the globe to explore.
            </p>
          </div>

          {/* Interactive TechGlobe Canvas */}
          <div className="w-full">
            <TechGlobe isColorful={isColorful} />
          </div>

          {/* Network Metrics Row */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-[var(--color-graphite)] merriweather-small text-[10px]">
            <div>
              <div className="text-2xl font-bold font-davinci text-white">150+</div>
              <div className="text-[var(--color-ash)] uppercase tracking-wider font-bold mt-1">Edge Nodes</div>
            </div>
            <div>
              <div className="text-2xl font-bold font-davinci text-white">&lt;50ms</div>
              <div className="text-[var(--color-ash)] uppercase tracking-wider font-bold mt-1">Avg Latency</div>
            </div>
            <div>
              <div className="text-2xl font-bold font-davinci text-white">99.99%</div>
              <div className="text-[var(--color-ash)] uppercase tracking-wider font-bold mt-1">Uptime</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
