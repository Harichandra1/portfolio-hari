import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Code2, Github, Linkedin, Sparkles } from 'lucide-react';
import {
  BackgroundGrid,
  FontStyles,
  Hero,
  Navbar,
  PlaygroundSection,
  ProjectCard,
  ProjectDetailPage,
} from './components/sections/PortfolioSections.jsx';
import { RESUME_DATA, SKILL_GROUPS } from './data/portfolioData.js';
import useUiAudio from './hooks/useUiAudio.js';
import TechBadge from './components/ui/TechBadge.jsx';

const SKILL_GROUPS_FALLBACK = [
  { title: 'Backend', items: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'Hibernate'] },
  { title: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS'] },
  { title: 'Data & Storage', items: ['PostgreSQL', 'Redis'] },
  { title: 'Cloud & Delivery', items: ['AWS', 'Docker', 'CI/CD', 'System Design'] },
];

const App = () => {
  const [isDark, setIsDark] = useState(true);
  const [activeProjectIndex, setActiveProjectIndex] = useState(null);
  const { isMuted, toggleMute, playHover, playClick } = useUiAudio();

  const toggleTheme = () => setIsDark(!isDark);
  const visibleSkillGroups = Array.isArray(SKILL_GROUPS) && SKILL_GROUPS.length > 0 ? SKILL_GROUPS : SKILL_GROUPS_FALLBACK;

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className={`theme-transition min-h-screen ${isDark ? 'bg-[#060a12] text-white' : 'bg-[#f3f7ff] text-slate-900'}`}>
      <FontStyles />
      <BackgroundGrid isDark={isDark} />
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
        isMuted={isMuted}
        toggleMute={toggleMute}
        onUiClick={playClick}
        onUiHover={playHover}
      />

      <main>
        {activeProjectIndex !== null ? (
          <ProjectDetailPage
            project={RESUME_DATA.projects[activeProjectIndex]}
            isDark={isDark}
            onBack={() => setActiveProjectIndex(null)}
            onUiClick={playClick}
            onUiHover={playHover}
          />
        ) : (
          <>
            <Hero isDark={isDark} onUiClick={playClick} onUiHover={playHover} />

            <section className={`py-24 px-6 border-y transition-colors duration-500 relative z-30 ${isDark ? 'bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-indigo-950/70 border-cyan-300/20' : 'bg-gradient-to-b from-white via-sky-50 to-indigo-50/70 border-slate-300 shadow-sm'}`}>
              <div className="max-w-7xl mx-auto">
                <div className="mb-12">
                  <h2 className="text-sm font-mono text-cyan-500 mb-3 font-bold tracking-[0.4em] uppercase">Core Stack</h2>
                  <h3 className={`text-4xl md:text-6xl font-bold font-display tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Engineering Capabilities</h3>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {(visibleSkillGroups.length ? visibleSkillGroups : SKILL_GROUPS_FALLBACK).map((group) => (
                    <div
                      key={group.title}
                      className={`rounded-2xl border p-5 min-h-[180px] transition-all duration-300 ${
                        isDark
                          ? 'border-cyan-300/25 bg-gradient-to-br from-slate-900/95 via-slate-900/80 to-cyan-950/55 shadow-[0_14px_28px_rgba(34,211,238,0.18)]'
                          : 'border-slate-200 bg-gradient-to-br from-white via-cyan-50/90 to-indigo-50/70 shadow-[0_12px_28px_rgba(14,165,233,0.16)]'
                      }`}
                    >
                      <p className={`mb-4 text-xs font-mono uppercase tracking-[0.2em] ${isDark ? 'text-cyan-400' : 'text-cyan-700'}`}>{group.title}</p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map((item) => <TechBadge key={`${group.title}-${item}`} tech={item} isDark={isDark} />)}
                      </div>
                    </div>
                  ))}
                </div>
                {visibleSkillGroups.length === 0 ? (
                  <p className={`mt-6 text-sm font-mono ${isDark ? 'text-amber-300' : 'text-amber-700'}`}>
                    Skills fallback loaded.
                  </p>
                ) : null}
              </div>
            </section>

            <section id="projects" className="py-28 px-6 relative z-10 max-w-7xl mx-auto">
              <div className="mb-20">
                <h2 className="text-sm font-mono text-cyan-500 mb-4 font-bold tracking-[0.4em] uppercase">Selection_v1.0</h2>
                <h3 className={`text-5xl md:text-7xl font-bold font-display tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>Case Studies</h3>
              </div>
              <div className="space-y-12">
                {RESUME_DATA.projects.map((p, i) => (
                  <ProjectCard
                    key={p.title}
                    project={p}
                    index={i}
                    isDark={isDark}
                    onOpen={() => setActiveProjectIndex(i)}
                    onUiClick={playClick}
                    onUiHover={playHover}
                  />
                ))}
              </div>
            </section>

            <section id="about" className={`py-28 px-6 relative z-10 transition-colors duration-500 ${isDark ? 'bg-gradient-to-b from-black/30 to-indigo-950/30' : 'bg-gradient-to-b from-slate-100/60 to-cyan-50/60'}`}>
              <div className="max-w-5xl mx-auto">
                <div className="grid md:grid-cols-3 gap-4 mb-12">
                  <div className={`rounded-2xl border p-5 ${isDark ? 'border-cyan-400/20 bg-cyan-500/10 shadow-[0_20px_40px_rgba(34,211,238,0.08)]' : 'border-cyan-200 bg-white shadow-[0_12px_24px_rgba(14,165,233,0.12)]'}`}>
                    <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-500 mb-3">Execution</p>
                    <p className={`${isDark ? 'text-gray-300' : 'text-slate-700'}`}>I ship complete features from architecture to production-ready UI.</p>
                  </div>
                  <div className={`rounded-2xl border p-5 ${isDark ? 'border-indigo-400/20 bg-indigo-500/10 shadow-[0_20px_40px_rgba(99,102,241,0.1)]' : 'border-indigo-200 bg-white shadow-[0_12px_24px_rgba(99,102,241,0.12)]'}`}>
                    <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-500 mb-3">Reliability</p>
                    <p className={`${isDark ? 'text-gray-300' : 'text-slate-700'}`}>I focus on performance, observability, and resilient integration patterns.</p>
                  </div>
                  <div className={`rounded-2xl border p-5 ${isDark ? 'border-fuchsia-400/20 bg-fuchsia-500/10 shadow-[0_20px_40px_rgba(217,70,239,0.1)]' : 'border-fuchsia-200 bg-white shadow-[0_12px_24px_rgba(217,70,239,0.12)]'}`}>
                    <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-500 mb-3">Product Lens</p>
                    <p className={`${isDark ? 'text-gray-300' : 'text-slate-700'}`}>I align technical decisions with user value and measurable outcomes.</p>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-24 gap-6">
                  <div>
                    <h2 className="text-sm font-mono text-cyan-500 mb-4 font-bold tracking-[0.4em] uppercase">Timeline</h2>
                    <h3 className="text-5xl md:text-6xl font-bold font-display tracking-tight">Professional Path</h3>
                  </div>
                  <p className={`max-w-sm text-sm font-mono leading-relaxed ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                    // Sequential log of professional evolution and academic milestones.
                  </p>
                </div>

                <div className={`relative border-l-2 ml-4 md:ml-12 pl-10 md:pl-20 space-y-24 ${isDark ? 'border-white/10' : 'border-slate-200'}`}>
                  {RESUME_DATA.experience.map((exp, i) => (
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      key={i}
                      className="relative group"
                    >
                      <div className={`absolute -left-[51px] md:-left-[61px] top-0 w-5 h-5 rounded-full border-4 border-cyan-500 transition-all duration-300 group-hover:scale-150 ${isDark ? 'bg-[#050505]' : 'bg-slate-50'}`} />
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-6">
                        <span className="font-mono text-xs font-bold text-cyan-500 uppercase tracking-widest">{exp.period}</span>
                        <span className={`text-[10px] font-mono px-3 py-1 rounded-lg border ${isDark ? 'border-white/10 text-gray-500' : 'border-black/5 text-slate-400'}`}>STATUS: COMPLETED</span>
                      </div>
                      <h4 className={`text-3xl md:text-4xl font-bold mb-2 font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>{exp.role}</h4>
                      <p className={`font-bold text-xl mb-6 flex items-center gap-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                        <span className="w-6 h-px bg-current opacity-30"></span> {exp.company}
                      </p>
                      <p className={`leading-relaxed max-w-2xl text-lg font-light ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{exp.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            <PlaygroundSection isDark={isDark} onUiClick={playClick} onUiHover={playHover} />

            <footer id="contact" className={`py-36 px-6 relative z-10 transition-colors duration-500 ${isDark ? 'bg-[#060a12]' : 'bg-white'}`}>
              <div className={`relative overflow-hidden max-w-6xl mx-auto text-center rounded-[2.5rem] border p-8 md:p-12 ${isDark ? 'border-white/10 bg-gradient-to-br from-slate-900/70 via-slate-900/55 to-cyan-950/40 shadow-[0_30px_80px_rgba(56,189,248,0.12)]' : 'border-slate-200 bg-gradient-to-br from-white via-sky-50/70 to-fuchsia-50/40 shadow-[0_20px_48px_rgba(14,165,233,0.16)]'}`}>
                <div className="absolute right-[-48px] bottom-[-28px] hidden md:block pointer-events-none">
                  <div className="relative w-[380px] h-[340px]">
                    <div className={`absolute right-28 bottom-2 w-28 h-44 rounded-[999px] rotate-[22deg] ${isDark ? 'bg-fuchsia-400/30' : 'bg-fuchsia-300/48'} blur-[1px]`} />
                    <div className={`absolute right-44 bottom-24 w-24 h-34 rounded-[999px] rotate-[-12deg] ${isDark ? 'bg-indigo-400/30' : 'bg-indigo-300/45'} blur-[1px]`} />
                    <div className={`absolute right-6 bottom-20 w-24 h-36 rounded-[999px] rotate-[46deg] ${isDark ? 'bg-cyan-400/30' : 'bg-cyan-300/45'} blur-[1px]`} />
                    <div className={`absolute right-24 bottom-0 w-2 h-28 rounded-full ${isDark ? 'bg-emerald-400/45' : 'bg-emerald-400/60'}`} />
                    <div className={`absolute right-10 bottom-8 w-20 h-28 rounded-[999px] rotate-[58deg] ${isDark ? 'bg-violet-400/22' : 'bg-violet-300/35'} blur-[1px]`} />
                    <div className={`absolute right-20 bottom-28 w-20 h-20 rounded-full ${isDark ? 'bg-white/12' : 'bg-white/65'} blur-sm`} />
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="mb-24 relative z-10"
                >
                  <h2 className="text-sm font-mono text-cyan-500 mb-8 font-bold tracking-[0.5em] uppercase">Available for Hire</h2>
                  <a href={`mailto:${RESUME_DATA.contact.email}`} className={`group relative inline-block text-5xl md:text-8xl font-bold font-display tracking-tighter transition-all hover:text-cyan-500 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    Say Hello.
                    <span className="absolute -bottom-4 left-0 w-0 h-2 bg-cyan-500 transition-all group-hover:w-full"></span>
                  </a>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-12 items-start pt-24 border-t border-white/5 relative z-10">
                  <div className="text-left">
                    <p className={`font-mono text-[10px] uppercase tracking-widest mb-6 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Socials</p>
                    <div className="flex gap-6">
                      <a href={RESUME_DATA.contact.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-500 transition-colors"><Linkedin className="w-6 h-6" /></a>
                      <a href={RESUME_DATA.contact.github} target="_blank" rel="noreferrer" className="hover:text-cyan-500 transition-colors"><Github className="w-6 h-6" /></a>
                      <a href={RESUME_DATA.contact.leetcode} target="_blank" rel="noreferrer" className="hover:text-cyan-500 transition-colors"><Code2 className="w-6 h-6" /></a>
                    </div>
                  </div>

                  <div className="text-left">
                    <p className={`font-mono text-[10px] uppercase tracking-widest mb-6 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Credentials</p>
                    <div className="flex flex-wrap gap-3">
                      {RESUME_DATA.certs.map(c => (
                        <div key={c} className={`px-3.5 py-2.5 rounded-xl border text-[10px] font-mono flex items-center gap-2.5 transition-all ${
                          isDark
                            ? 'bg-gradient-to-r from-amber-400/12 via-fuchsia-400/10 to-cyan-400/12 border-white/15 text-gray-200 shadow-[0_8px_18px_rgba(251,191,36,0.15)]'
                            : 'bg-gradient-to-r from-amber-50 via-rose-50 to-cyan-50 border-slate-200 shadow-[0_8px_18px_rgba(244,114,182,0.15)] text-slate-700'
                        }`}>
                          <Award className="w-5 h-5 text-yellow-500" />
                          <span>{c}</span>
                          <Sparkles className={`w-3.5 h-3.5 ${isDark ? 'text-cyan-300' : 'text-cyan-600'}`} />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="text-left md:text-right">
                    <p className={`font-mono text-[10px] uppercase tracking-widest mb-6 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Local_Time</p>
                    <p className="font-mono text-xl font-bold">{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} IST</p>
                    <p className={`text-xs mt-3 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Typically replies within 24 hours</p>
                    <p className={`text-[10px] font-mono mt-4 ${isDark ? 'text-gray-600' : 'text-slate-400'}`}>
                      &copy; {new Date().getFullYear()} Hari Rao. Build_01.29.26
                    </p>
                  </div>
                </div>
              </div>
            </footer>
          </>
        )}
      </main>
    </div>
  );
};

export default App;
