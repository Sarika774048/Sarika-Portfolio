import React from 'react';

// Custom lightweight SVG Icons to avoid Lucide resolution issues
const XIcon = ({ size = 14 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);

const PrinterIcon = ({ size = 14 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="inline-block"><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/><path d="M6 2h12v4H6z"/></svg>
);

export default function ResumeModal({ onClose, handlePrint }) {
  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex justify-center items-center p-4 overflow-y-auto print:p-0 print:bg-white print:relative"
      onClick={onClose}
      id="resume-modal-overlay"
    >
      <div 
        className="bg-white/85 border border-white/30 backdrop-blur-2xl max-w-3xl w-full p-8 md:p-12 relative flex flex-col gap-8 rounded-2xl shadow-2xl print:shadow-none print:border-none print:bg-white print:p-0"
        onClick={(e) => e.stopPropagation()}
        id="resume-modal-content"
      >
        {/* Close & Print Buttons */}
        <div className="absolute top-4 right-4 flex gap-4 print:hidden">
          <button 
            onClick={handlePrint}
            className="w-8 h-8 rounded-full border border-[var(--color-ink)] flex items-center justify-center hover:bg-[var(--color-ink)] hover:text-white transition-colors duration-200 cursor-pointer bg-white/40"
            title="Print Resume"
          >
            <PrinterIcon size={14} />
          </button>
          <button 
            onClick={onClose}
            className="w-8 h-8 rounded-full border border-[var(--color-ink)] flex items-center justify-center hover:bg-[var(--color-ink)] hover:text-white transition-colors duration-200 cursor-pointer bg-white/40"
            title="Close"
          >
            <XIcon size={14} />
          </button>
        </div>

        {/* Resume Content */}
        <div className="flex flex-col gap-6 print:text-black">
          {/* Header */}
          <div className="border-b-2 border-black pb-4 text-center md:text-left">
            <h1 className="font-davinci text-[43px] font-medium leading-none tracking-tight">Sarika N</h1>
            <p className="uppercase tracking-widest text-[var(--color-graphite)] mt-1 merriweather-small text-[10px] font-bold">
              Full Stack Developer Intern • BE Computer Science
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-4 text-[10px] text-[var(--color-graphite)] mt-3 merriweather-small">
              <span>+91 9742016318</span>
              <span>|</span>
              <span>sarikanmks9880@gmail.com</span>
              <span>|</span>
              <span>linkedin.com/in/sarika-n-0323552ba</span>
              <span>|</span>
              <span>github.com/Sarika774048</span>
            </div>
          </div>

          {/* Education */}
          <div className="flex flex-col gap-2 merriweather-small text-xs">
            <h2 className="font-davinci text-lg uppercase tracking-wider border-b border-black pb-1 font-bold">Education</h2>
            <div className="flex justify-between items-baseline">
              <div>
                <span className="font-bold">Bangalore College of Engineering &amp; Technology</span>
                <span className="text-[var(--color-graphite)]"> — BE in Computer Science</span>
              </div>
              <span className="text-[var(--color-graphite)]">2022 – 2026</span>
            </div>
            <p className="text-[11px] text-[var(--color-graphite)] pl-4">CGPA: 9.55</p>

            <div className="flex justify-between items-baseline mt-1">
              <div>
                <span className="font-bold">Bharath Education Society</span>
                <span className="text-[var(--color-graphite)]"> — Pre-University College</span>
              </div>
              <span className="text-[var(--color-graphite)]">2020 – 2022</span>
            </div>
            <p className="text-[11px] text-[var(--color-graphite)] pl-4">Score: 95%</p>
          </div>

          {/* Skills */}
          <div className="flex flex-col gap-2 merriweather-small text-xs">
            <h2 className="font-davinci text-lg uppercase tracking-wider border-b border-black pb-1 font-bold">Skills</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div><span className="font-bold">Languages:</span> Java, JavaScript</div>
              <div><span className="font-bold">Frontend:</span> React.js, HTML5, CSS3, Tailwind CSS, DOM</div>
              <div><span className="font-bold">Backend:</span> Spring, Spring Boot, Hibernate, JSP, REST APIs</div>
              <div><span className="font-bold">Database &amp; Tools:</span> MySQL, Git, GitHub, Postman, VS Code</div>
            </div>
          </div>

          {/* Experience */}
          <div className="flex flex-col gap-2 merriweather-small text-xs">
            <h2 className="font-davinci text-lg uppercase tracking-wider border-b border-black pb-1 font-bold">Experience</h2>
            <div className="flex justify-between items-baseline">
              <div>
                <span className="font-bold">Tap Academy</span>
                <span className="text-[var(--color-graphite)]"> — Full Stack Developer Intern</span>
              </div>
              <span className="text-[var(--color-graphite)]">Feb 2026 – Present</span>
            </div>
            <ul className="list-disc pl-5 text-[11px] text-[var(--color-graphite)] flex flex-col gap-1">
              <li>Developed full-stack web applications using Java, Spring Boot, and React.</li>
              <li>Built and structured REST APIs with Postman validations.</li>
              <li>Designed relational database schemas and optimized SQL queries.</li>
              <li>Participated in Agile iterations, emphasizing code cleanups and bug diagnostics.</li>
            </ul>
          </div>

          {/* Projects */}
          <div className="flex flex-col gap-3 merriweather-small text-xs">
            <h2 className="font-davinci text-lg uppercase tracking-wider border-b border-black pb-1 font-bold">Projects</h2>
            
            <div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold">E-Commerce Application</span>
                <span className="text-[var(--color-graphite)]">React, Spring Boot, MySQL</span>
              </div>
              <p className="text-[11px] text-[var(--color-graphite)] mt-1">
                Designed catalog routing, cart structures, and order stateful layers. Developed REST APIs for secure transactions and optimized queries via database indexing.
              </p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <span className="font-bold">E-Learning Platform</span>
                <span className="text-[var(--color-graphite)]">React, Spring Boot, MySQL</span>
              </div>
              <p className="text-[11px] text-[var(--color-graphite)] mt-1">
                Created user dashboard overlays, course tracks, and progress trackers. Structured backend modular services using Hibernate ORM mapping.
              </p>
            </div>

            <div>
              <div className="flex justify-between items-baseline">
                <a 
                  href="https://github.com/Sarika774048/Mealtime" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-bold hover:text-cyan-600 transition-colors"
                >
                  Mealtime — Food Delivery App
                </a>
                <span className="text-[var(--color-graphite)]">Jakarta Servlets, JSP, MySQL, JDBC</span>
              </div>
              <p className="text-[11px] text-[var(--color-graphite)] mt-1">
                Engineered an enterprise Java EE online food delivery platform using Jakarta Servlets, JSP, MySQL, JDBC, MVC &amp; DAO patterns, HTTP Session state management, live cart CRUD, and simulated payment gateway.
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div className="flex flex-col gap-2 merriweather-small text-xs">
            <h2 className="font-davinci text-lg uppercase tracking-wider border-b border-black pb-1 font-bold">Achievements</h2>
            <ul className="list-disc pl-5 text-[11px] text-[var(--color-graphite)] flex flex-col gap-1">
              <li>Solved 300+ Data Structures &amp; Algorithms questions on LeetCode.</li>
              <li>Solved 1000+ algorithmic challenges on Tap Academy portal.</li>
              <li>Maintained academic excellence with a CGPA of 9.55.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
