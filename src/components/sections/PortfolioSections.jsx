import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BarChart3,
  CheckCircle2,
  Cloud,
  Code2,
  Cpu,
  Database,
  ExternalLink,
  Gauge,
  Github,
  Linkedin,
  Moon,
  Play,
  ShieldCheck,
  Sparkles,
  Sun,
  Terminal,
  Volume2,
  VolumeX,
} from 'lucide-react';
import TechBadge from '../ui/TechBadge.jsx';
import { RESUME_DATA } from '../../data/portfolioData.js';

const FontStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&display=swap');
    
    :root {
      --font-display: 'Syne', sans-serif;
      --font-body: 'Space Grotesk', sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
    }

    body {
      font-family: var(--font-body);
      scroll-behavior: smooth;
    }
    
    h1, h2, h3, h4, .font-display { font-family: var(--font-display); }
    code, .font-mono { font-family: var(--font-mono) !important; }

    .pixelated {
      image-rendering: pixelated;
      image-rendering: crisp-edges;
    }

    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb {
      background: #0ea5e9;
      border-radius: 10px;
    }

    .theme-transition {
      transition: background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), 
                  color 0.5s cubic-bezier(0.4, 0, 0.2, 1),
                  border-color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }
  `}</style>
);

const CustomCursor = ({ isDark }) => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const moveCursor = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    
    const handleMouseOver = (e) => {
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON' || e.target.closest('button') || e.target.closest('a')) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        className={`fixed top-0 left-0 w-4 h-4 rounded-full pointer-events-none z-[60] hidden md:block ${isDark ? 'bg-cyan-400 mix-blend-difference' : 'bg-cyan-600'}`}
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovered ? 3 : 1 }}
        transition={{ type: "spring", stiffness: 250, damping: 20 }}
      />
      <motion.div
        className={`fixed top-0 left-0 w-10 h-10 rounded-full border pointer-events-none z-[59] hidden md:block ${isDark ? 'border-white/30' : 'border-black/20'}`}
        style={{ x: mouseX, y: mouseY, translateX: '-50%', translateY: '-50%' }}
        animate={{ scale: hovered ? 1.5 : 1, opacity: hovered ? 0 : 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 25, delay: 0.02 }}
      />
    </>
  );
};

const BackgroundGrid = ({ isDark }) => (
  <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none transition-colors duration-700">
    <div className={`absolute inset-0 ${isDark ? 'bg-[#060a12]' : 'bg-[#f3f7ff]'}`} />
    <div className={`absolute inset-0 ${isDark 
      ? 'bg-[linear-gradient(to_right,#8fa0ff14_1px,transparent_1px),linear-gradient(to_bottom,#8fa0ff14_1px,transparent_1px)]' 
      : 'bg-[linear-gradient(to_right,#27447214_1px,transparent_1px),linear-gradient(to_bottom,#27447214_1px,transparent_1px)]'
    } bg-[size:32px_32px]`} />
    <div className={`absolute inset-0 ${isDark ? 'bg-[radial-gradient(circle_at_20%_15%,#1e3a8a55_0%,transparent_30%),radial-gradient(circle_at_80%_25%,#0d948855_0%,transparent_30%),radial-gradient(circle_at_55%_80%,#9333ea40_0%,transparent_28%)]' : 'bg-[radial-gradient(circle_at_20%_15%,#60a5fa33_0%,transparent_30%),radial-gradient(circle_at_80%_25%,#2dd4bf40_0%,transparent_30%),radial-gradient(circle_at_55%_80%,#c084fc30_0%,transparent_28%)]'}`} />
    <motion.div 
      animate={{ 
        scale: [1, 1.12, 1],
        opacity: isDark ? [0.08, 0.16, 0.08] : [0.12, 0.22, 0.12]
      }}
      transition={{ duration: 10, repeat: Infinity }}
      className={`absolute left-[-10%] top-[-10%] -z-10 h-[520px] w-[520px] rounded-full bg-cyan-500 blur-[120px]`} 
    />
    <motion.div 
      animate={{ 
        scale: [1, 1.2, 1],
        opacity: isDark ? [0.06, 0.12, 0.06] : [0.1, 0.2, 0.1]
      }}
      transition={{ duration: 8, repeat: Infinity, delay: 2 }}
      className={`absolute right-[-5%] bottom-[-5%] -z-10 h-[440px] w-[440px] rounded-full bg-fuchsia-500 blur-[120px]`} 
    />
  </div>
);

const DigitalAvatar = ({ isDark }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const scale = 12;
    const cols = 24, rows = 24;
    canvas.width = cols * scale; canvas.height = rows * scale;
    
    // Palette adjustments for light/dark
    const P = {
      _: 'transparent', 
      H: isDark ? '#1a1a1a' : '#2d2d2d', // Hair
      S: isDark ? '#d2a679' : '#e0bb95', // Skin
      T: isDark ? '#8d5524' : '#a67c52', // Midtone
      E: isDark ? '#000000' : '#111111', // Eyes
      B: isDark ? '#5e3a22' : '#4a2e1b', // Beard/Details
      L: isDark ? '#60a5fa' : '#3b82f6', // Shirt light
      D: isDark ? '#1d4ed8' : '#1e3a8a', // Shirt dark
    };

    const pixelMap = [
      "________________________",
      "_________HHHHHH_________",
      "______HHHHHHHHHHHH______",
      "_____HHHHHHHHHHHHHH_____",
      "____HHHHHHHHHHHHHHHH____",
      "___HHHHHSSSTTSSHHHHH____",
      "___HHHSSSTTTTTTSSHHH____",
      "___HHSSSTTTTTTTTSSHH____",
      "___HHSSSTTTTTTTTSSHH____",
      "___HHTSESTTTTTTSETHH____",
      "___HHSSSTTTTTTTTSSHH____",
      "___HHSSSTTTTTTTTSSHH____",
      "___HHSSSSTTTTSSSSHHH____",
      "____HHTTBBBBBBTTHHH_____",
      "____HHTBBBBBBBBTTHH_____",
      "_____HTBBBBBBBBTTH______",
      "_____HTBBBBBBBBTHH______",
      "______TTTBBBBTTTT_______",
      "______TTTTTTTTTT________",
      "____DDLDDLDDLDDLDDLD____",
      "___DDLDDLDDLDDLDDLDDL___",
      "__DDLDDLDDLDDLDDLDDLDD__",
      "__DDLDDLDDLDDLDDLDDLDD__",
      "__DDLDDLDDLDDLDDLDDLDD__",
    ];

    ctx.clearRect(0,0, canvas.width, canvas.height);
    pixelMap.forEach((row, y) => {
      for (let x = 0; x < cols; x++) {
        const color = P[row[x] || '_'];
        if (color !== 'transparent') {
          ctx.fillStyle = color;
          ctx.fillRect(x * scale, y * scale, scale, scale);
        }
      }
    });
  }, [isDark]);

  return (
    <div className={`w-full h-full flex items-center justify-center transition-colors duration-500 ${isDark ? 'bg-cyan-900/10' : 'bg-cyan-50/50'}`}>
      <canvas ref={canvasRef} className="w-full h-full object-contain pixelated" style={{ imageRendering: 'pixelated' }} />
    </div>
  );
};

const Navbar = ({ isDark, toggleTheme, isMuted, toggleMute, onUiClick, onUiHover }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 md:px-6 py-4 transition-all duration-500">
      <div className={`mx-auto w-full max-w-[1240px] rounded-2xl border px-4 md:px-6 py-3 flex justify-between items-center transition-all duration-500 ${
        isDark
          ? `backdrop-blur-2xl bg-[linear-gradient(120deg,rgba(15,23,42,0.62),rgba(30,41,59,0.35))] border-white/20 shadow-[0_20px_50px_rgba(6,182,212,0.12)] ${scrolled ? 'py-2.5' : 'py-3'}`
          : `backdrop-blur-2xl bg-[linear-gradient(120deg,rgba(255,255,255,0.72),rgba(224,242,254,0.4))] border-black/10 shadow-[0_16px_40px_rgba(14,165,233,0.12)] ${scrolled ? 'py-2.5' : 'py-3'}`
      }`}>
        <div className={`text-xl font-bold tracking-tighter font-display ${isDark ? 'text-white' : 'text-slate-900'}`}>
          HARI<span className="text-cyan-500">.DEV</span>
        </div>
        <div className="flex items-center gap-4 md:gap-6">
        <div className={`hidden md:flex gap-8 text-[10px] font-bold tracking-widest uppercase font-mono ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
          <a href="#projects" onClick={onUiClick} onMouseEnter={onUiHover} className="hover:text-cyan-500 transition-colors">Work</a>
          <a href="#about" onClick={onUiClick} onMouseEnter={onUiHover} className="hover:text-cyan-500 transition-colors">About</a>
          <a href="#contact" onClick={onUiClick} onMouseEnter={onUiHover} className="hover:text-cyan-500 transition-colors">Contact</a>
          <a href={RESUME_DATA.contact.linkedin} target="_blank" rel="noreferrer" onClick={onUiClick} onMouseEnter={onUiHover} className="hover:text-cyan-500 transition-colors">Profile</a>
        </div>

        <button
          onClick={() => {
            onUiClick();
            toggleMute();
          }}
          onMouseEnter={onUiHover}
          className={`p-2.5 rounded-xl border transition-all duration-500 ${
            isDark ? 'border-white/10 bg-white/5 hover:bg-white/10 text-cyan-300' : 'border-black/10 bg-black/5 hover:bg-black/10 text-cyan-700'
          }`}
          aria-label={isMuted ? "Unmute interface sounds" : "Mute interface sounds"}
        >
          {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
        
        <button 
          onClick={() => {
            onUiClick();
            toggleTheme();
          }}
          onMouseEnter={onUiHover}
          className={`p-2.5 rounded-xl border transition-all duration-500 ${
            isDark 
              ? 'border-white/10 bg-white/5 hover:bg-white/10 text-yellow-400' 
              : 'border-black/10 bg-black/5 hover:bg-black/10 text-indigo-600'
          }`}
        >
          <AnimatePresence mode="wait">
            {isDark ? (
              <motion.div key="sun" initial={{ scale: 0.5, rotate: -45, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ scale: 0.5, rotate: 45, opacity: 0 }}>
                <Sun className="w-5 h-5" />
              </motion.div>
            ) : (
              <motion.div key="moon" initial={{ scale: 0.5, rotate: -45, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }} exit={{ scale: 0.5, rotate: 45, opacity: 0 }}>
                <Moon className="w-5 h-5" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
      </div>
    </nav>
  );
};

const Hero = ({ isDark, onUiClick, onUiHover }) => (
  <section className="relative min-h-screen flex flex-col justify-center items-center px-6 z-10 pt-32 md:pt-36 pb-12 overflow-hidden">
    {/* Crisp 3D backdrop layers */}
    <div className="absolute inset-0 pointer-events-none">
      <div className={`absolute inset-0 ${isDark ? 'bg-[radial-gradient(ellipse_at_top,#102236_0%,transparent_55%)]' : 'bg-[radial-gradient(ellipse_at_top,#dbeafe_0%,transparent_55%)]'}`} />
      <div className={`absolute left-[8%] top-[18%] h-56 w-56 rounded-[2rem] rotate-12 border ${isDark ? 'border-cyan-400/20 bg-cyan-500/10' : 'border-cyan-300/40 bg-cyan-100/60'} shadow-2xl backdrop-blur-sm`} />
      <div className={`absolute right-[12%] top-[24%] h-44 w-44 rounded-[1.5rem] -rotate-6 border ${isDark ? 'border-blue-400/20 bg-blue-500/10' : 'border-blue-300/40 bg-blue-100/60'} shadow-xl backdrop-blur-sm`} />
      <div className={`absolute right-[18%] bottom-[18%] h-64 w-64 rounded-[2.5rem] rotate-[14deg] border ${isDark ? 'border-teal-400/20 bg-teal-500/10' : 'border-teal-300/40 bg-teal-100/60'} shadow-2xl backdrop-blur-sm`} />
    </div>
    <div className="max-w-7xl w-full grid lg:grid-cols-[1.2fr_0.8fr] gap-12 items-center">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative order-2 lg:order-1">
        <div className="flex items-center gap-3 mb-6">
           <span className="w-12 h-[2px] bg-cyan-500"></span>
           <h2 className="text-cyan-500 font-mono tracking-widest text-xs uppercase font-bold flex items-center gap-2">
             <Terminal className="w-3 h-3" /> System Architect / v2.5.0
           </h2>
        </div>
        <h1 className={`text-5xl md:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.92] font-display mb-8 ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Building Scalable Digital Products<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-fuchsia-400">with Precision, Speed, and Strong UX</span>
        </h1>
        <p className={`max-w-xl text-lg md:text-xl leading-relaxed font-light mb-8 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
          I build production-ready systems across <span className={`font-bold ${isDark ? 'text-cyan-400' : 'text-cyan-700'}`}>Spring Boot + Microservices</span> and
          <span className={`font-bold ${isDark ? 'text-teal-400' : 'text-teal-700'}`}> React frontends</span>, with measurable performance and reliability outcomes.
        </p>
        <div className="grid grid-cols-3 gap-3 max-w-xl mb-10">
          <div className={`rounded-xl border px-4 py-3 ${isDark ? 'border-cyan-300/20 bg-cyan-400/10' : 'border-cyan-200 bg-white'} shadow-xl`}>
            <p className="font-display text-2xl font-bold">4+</p>
            <p className={`text-[10px] font-mono uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Case Studies</p>
          </div>
          <div className={`rounded-xl border px-4 py-3 ${isDark ? 'border-indigo-300/20 bg-indigo-400/10' : 'border-indigo-200 bg-white'} shadow-xl`}>
            <p className="font-display text-2xl font-bold">30%</p>
            <p className={`text-[10px] font-mono uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Perf Gains</p>
          </div>
          <div className={`rounded-xl border px-4 py-3 ${isDark ? 'border-fuchsia-300/20 bg-fuchsia-400/10' : 'border-fuchsia-200 bg-white'} shadow-xl`}>
            <p className="font-display text-2xl font-bold">E2E</p>
            <p className={`text-[10px] font-mono uppercase tracking-widest ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>Ownership</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4">
          <a href="#projects" onClick={onUiClick} onMouseEnter={onUiHover} className="group px-10 py-4 bg-cyan-600 text-white font-bold rounded-2xl hover:bg-cyan-500 hover:shadow-2xl hover:shadow-cyan-500/30 transition-all font-display flex items-center gap-3">
            View Projects <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href={RESUME_DATA.contact.linkedin} target="_blank" rel="noreferrer" onClick={onUiClick} onMouseEnter={onUiHover} className={`px-10 py-4 border rounded-2xl transition-all flex items-center gap-3 font-mono text-xs font-bold ${isDark ? 'border-white/10 text-white hover:bg-white/5' : 'border-black/10 text-slate-900 hover:bg-black/5'}`}>
            <Linkedin className="w-4 h-4" /> VIEW_PROFILE
          </a>
        </div>
      </motion.div>

      <div className="relative order-1 lg:order-2 flex justify-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className={`relative w-64 h-64 md:w-[400px] md:h-[400px] rounded-[3rem] overflow-hidden border-[12px] transition-all duration-500 z-10 ${isDark ? 'border-white/10 shadow-[0_30px_80px_rgba(56,189,248,0.25)]' : 'border-black/5 shadow-[0_30px_80px_rgba(14,165,233,0.22)]'}`}>
            <DigitalAvatar isDark={isDark} />
          </div>
          {/* Decorative floating elements */}
          <motion.div 
            animate={{ y: [0, -20, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className={`absolute -top-6 -right-6 p-4 rounded-2xl backdrop-blur-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/80 border-black/5 shadow-lg'} z-20`}
          >
            <Cpu className="w-6 h-6 text-cyan-500" />
          </motion.div>
          <motion.div 
            animate={{ y: [0, 20, 0] }} 
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className={`absolute -bottom-8 -left-8 p-4 rounded-2xl backdrop-blur-xl border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/80 border-black/5 shadow-lg'} z-20`}
          >
            <Database className="w-6 h-6 text-purple-500" />
          </motion.div>
        </motion.div>
      </div>
    </div>

    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5 }}
      className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className={`text-[10px] uppercase tracking-[0.3em] font-mono ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>Initiate_Scroll</span>
      <div className={`w-px h-12 bg-gradient-to-b from-cyan-500 to-transparent relative`}>
        <motion.div 
          animate={{ y: [0, 24, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute top-0 left-[-2px] w-1 h-1 bg-cyan-500 rounded-full"
        />
      </div>
    </motion.div>
  </section>
);

const HeroBridgeShowcase = ({ isDark }) => (
  <section className="px-6 py-8 relative z-10">
    <div className="max-w-7xl mx-auto flex justify-center">
      <div className={`relative w-full max-w-xl rounded-[2rem] border p-7 md:p-8 ${
        isDark
          ? 'bg-[linear-gradient(135deg,rgba(15,23,42,0.72),rgba(30,41,59,0.5))] border-white/15 shadow-[0_28px_70px_rgba(14,165,233,0.14)]'
          : 'bg-[linear-gradient(135deg,rgba(255,255,255,0.84),rgba(224,242,254,0.65))] border-slate-200 shadow-[0_22px_60px_rgba(14,165,233,0.16)]'
      }`}>
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-cyan-500 mb-6">Frontend</p>
        <div className="flex flex-wrap gap-3 max-w-md">
          <TechBadge tech="React.js" isDark={isDark} />
          <TechBadge tech="Next.js" isDark={isDark} />
          <TechBadge tech="Tailwind CSS" isDark={isDark} />
        </div>
        <div className="absolute right-6 top-1/2 -translate-y-1/2">
          <div className={`w-14 h-14 rounded-full border flex items-center justify-center ${
            isDark ? 'border-white/20 bg-white/5' : 'border-slate-300/70 bg-white/80'
          }`}>
            <div className="w-6 h-6 rounded-full bg-cyan-500" />
          </div>
        </div>
      </div>
    </div>
  </section>
);

const PlaygroundSection = ({ isDark, onUiClick, onUiHover }) => {
  const [mode, setMode] = useState("sunset");
  const modeStyles = {
    sunset: "from-orange-400 via-rose-400 to-purple-500",
    ocean: "from-sky-400 via-cyan-500 to-emerald-400",
    night: "from-indigo-700 via-slate-800 to-cyan-700"
  };

  return (
    <section className="py-24 px-6 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <h2 className="text-sm font-mono text-cyan-500 mb-3 font-bold tracking-[0.4em] uppercase">Playground</h2>
          <h3 className="text-4xl md:text-6xl font-bold font-display tracking-tight">Interactive Surface</h3>
        </div>
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-center">
          <div className={`rounded-2xl border p-6 ${isDark ? 'border-white/10 bg-white/[0.03]' : 'border-slate-200 bg-white/90'}`}>
            <p className={`${isDark ? 'text-gray-300' : 'text-slate-700'} mb-6`}>
              Drag the card and switch color moods. This demonstrates interaction quality and motion polish.
            </p>
            <div className="flex flex-wrap gap-3">
              {Object.keys(modeStyles).map((option) => (
                <button
                  key={option}
                  onClick={() => {
                    onUiClick();
                    setMode(option);
                  }}
                  onMouseEnter={onUiHover}
                  className={`px-4 py-2 rounded-xl border text-xs font-mono uppercase tracking-widest ${
                    mode === option
                      ? (isDark ? 'border-cyan-300/50 bg-cyan-400/15 text-cyan-200' : 'border-cyan-300 bg-cyan-50 text-cyan-700')
                      : (isDark ? 'border-white/10 text-gray-300 hover:bg-white/5' : 'border-slate-200 text-slate-700 hover:bg-slate-50')
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
          <motion.div
            drag
            dragElastic={0.12}
            whileTap={{ cursor: "grabbing", scale: 1.02 }}
            className={`relative rounded-[2rem] border p-8 h-[260px] cursor-grab overflow-hidden ${
              isDark ? 'border-white/10 bg-white/[0.03]' : 'border-slate-200 bg-white'
            }`}
          >
            <div className={`absolute inset-0 opacity-90 bg-gradient-to-br ${modeStyles[mode]}`} />
            {mode === "sunset" ? (
              <>
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_42%,rgba(20,30,70,0.45)_100%)]" />
                <div className="absolute top-10 right-14 w-16 h-16 rounded-full bg-orange-300/90 shadow-[0_0_60px_rgba(251,146,60,0.75)]" />
                <div className="absolute left-0 right-0 bottom-0 h-20 bg-[linear-gradient(to_top,rgba(17,24,39,0.85),transparent)]" />
              </>
            ) : null}
            {mode === "ocean" ? (
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_15%,#ffffff70_0%,transparent_25%),linear-gradient(to_bottom,transparent_55%,rgba(3,105,161,0.45)_100%)]" />
            ) : null}
            {mode === "night" ? (
              <>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,#f8fafc88_0%,transparent_20%)]" />
                <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_58%,rgba(2,6,23,0.8)_100%)]" />
              </>
            ) : null}
            <div className="relative z-10 h-full flex items-end">
              <p className="font-display text-3xl md:text-4xl font-bold text-white drop-shadow-xl">Drag The Scene</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index, isDark, onOpen, onUiHover, onUiClick }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50 }} 
    whileInView={{ opacity: 1, y: 0 }} 
    viewport={{ once: true, margin: "-100px" }}
    className={`group mb-24 last:mb-0 ${index === 0 ? "lg:mb-28" : ""}`}
  >
    <div className={`relative rounded-[2.5rem] overflow-hidden border transition-all duration-500 ${
      isDark ? 'bg-gradient-to-br from-slate-900/70 via-slate-900/55 to-indigo-900/40 border-white/10 hover:border-cyan-400/45' : 'bg-gradient-to-br from-white via-cyan-50/40 to-fuchsia-50/35 border-slate-200 hover:border-cyan-400/45 shadow-xl'
    }`}>
      {index === 0 ? (
        <div className={`absolute top-5 right-5 z-20 text-[10px] uppercase tracking-[0.2em] font-mono font-bold px-3 py-1.5 rounded-full border ${
          isDark ? 'bg-cyan-500/15 border-cyan-400/40 text-cyan-300' : 'bg-cyan-50 border-cyan-200 text-cyan-700'
        }`}>
          Featured Case Study
        </div>
      ) : null}
      <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-0">
        <div className={`p-8 md:p-14 xl:p-20 ${index === 0 ? "xl:py-24" : ""}`}>
          <div className="flex items-center gap-4 mb-6">
            <span className={`text-[10px] px-3 py-1 rounded-full font-mono font-bold tracking-tighter ${isDark ? 'bg-white/5 text-cyan-400' : 'bg-cyan-50 text-cyan-600'}`}>
              0{index + 1}
            </span>
            <span className={`font-mono text-xs font-bold uppercase tracking-widest ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
              {project.category}
            </span>
          </div>

          {project.impactStat ? (
            <div className={`inline-flex items-center gap-2 text-[11px] font-mono font-bold px-3 py-1.5 rounded-xl border mb-6 ${
              isDark ? 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300' : 'border-cyan-200 bg-cyan-50 text-cyan-700'
            }`}>
              <BarChart3 className="w-3.5 h-3.5" />
              {project.impactStat}
            </div>
          ) : null}
          
          <h3 className={`text-4xl md:text-5xl font-bold mb-6 font-display group-hover:text-cyan-500 transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
            {project.title}
          </h3>
          
          <p className={`text-lg mb-10 leading-relaxed font-light ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-3 mb-12">
            {project.tech.map(t => (
              <TechBadge key={`${project.title}-${t}`} tech={t} isDark={isDark} />
            ))}
          </div>
          
          <div className="flex flex-wrap gap-8">
            <button
              onClick={() => {
                onUiClick();
                onOpen();
              }}
              onMouseEnter={onUiHover}
              className={`flex items-center gap-2.5 font-mono text-xs font-bold ${isDark ? 'text-cyan-300' : 'text-cyan-700'} hover:text-cyan-500 transition-all`}
            >
              OPEN_CASE_STUDY <ArrowRight className="w-4 h-4" />
            </button>
            {project.githubLink ? (
              <a href={project.githubLink} target="_blank" rel="noreferrer" onClick={onUiClick} onMouseEnter={onUiHover} className={`flex items-center gap-2.5 font-mono text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'} hover:text-cyan-500 transition-all`}>
                <Github className="w-5 h-5" /> [SOURCE_CODE]
              </a>
            ) : null}
            {project.link ? (
              <a href={project.link} target="_blank" rel="noreferrer" onClick={onUiClick} onMouseEnter={onUiHover} className={`flex items-center gap-2.5 font-mono text-xs font-bold ${isDark ? 'text-white' : 'text-slate-900'} hover:text-cyan-500 transition-all group/link`}>
                DEPLOYED_PREVIEW <ExternalLink className="w-4 h-4 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform" />
              </a>
            ) : null}
          </div>
        </div>
        
        <div className={`relative min-h-[400px] flex items-center justify-center overflow-hidden bg-gradient-to-br ${project.color}`}>
          {/* Abstract Pattern */}
          <div className="absolute inset-0 opacity-15 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/graphy-dark.png')]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#ffffff40_0%,transparent_42%),radial-gradient(circle_at_80%_75%,#00000040_0%,transparent_45%)]" />
          
          <motion.div 
            whileHover={{ scale: 1.06, rotate: 2 }} 
            className="relative z-10 drop-shadow-2xl"
          >
             {index === 0 && <Play className="w-32 h-32 md:w-48 md:h-48 text-white/40" />}
             {index === 1 && <Database className="w-32 h-32 md:w-48 md:h-48 text-white/40" />}
             {index === 2 && <Sparkles className="w-32 h-32 md:w-48 md:h-48 text-white/40" />}
             {index === 3 && <Cloud className="w-32 h-32 md:w-48 md:h-48 text-white/40" />}
          </motion.div>

          {/* Floating Accents */}
          <div className="absolute top-10 right-10 w-24 h-24 bg-white/15 rounded-full blur-2xl" />
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-black/20 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  </motion.div>
);

const ProjectDetailPage = ({ project, isDark, onBack, onUiClick, onUiHover }) => {
  const detail = project.caseStudy;
  const trustSignals = detail.trustSignals || [];

  return (
    <section className="pt-28 pb-24 px-6 relative z-10">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => {
            onUiClick();
            onBack();
          }}
          onMouseEnter={onUiHover}
          className={`mb-10 inline-flex items-center gap-2 px-4 py-2 rounded-xl border font-mono text-xs font-bold transition-colors ${
            isDark ? 'border-white/10 text-gray-200 hover:bg-white/5' : 'border-black/10 text-slate-800 hover:bg-black/5'
          }`}
        >
          <ArrowLeft className="w-4 h-4" />
          BACK_TO_CASE_STUDIES
        </button>

        <div className={`rounded-[2rem] overflow-hidden border mb-12 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white shadow-xl'}`}>
          <div className={`h-72 md:h-96 bg-gradient-to-br ${project.color} relative p-8 md:p-12 flex flex-col justify-end`}>
            <div className="absolute inset-0 opacity-10 mix-blend-overlay bg-[url('https://www.transparenttextures.com/patterns/graphy-dark.png')]" />
            <p className="text-[10px] font-mono uppercase tracking-[0.35em] text-white/80 mb-4">Project Brief</p>
            <h1 className="text-3xl md:text-6xl font-display font-bold tracking-tight text-white">{detail.subtitle}</h1>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-12">
          <div className={`rounded-2xl border p-5 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-500 mb-3">Impact</p>
            <p className={`text-2xl font-display font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{project.impactStat || "Production-grade build"}</p>
          </div>
          <div className={`rounded-2xl border p-5 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-500 mb-3">Engineering Depth</p>
            <p className={`text-2xl font-display font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{detail.modules.length}+ Core Modules</p>
          </div>
          <div className={`rounded-2xl border p-5 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-500 mb-3">Trust Signals</p>
            <p className={`text-2xl font-display font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>{trustSignals.length || 3} Proof Points</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-[1fr_320px] gap-10 items-start">
          <div className="space-y-12">
            <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <p className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-500 mb-4">Menu</p>
              <p className={`text-sm font-mono ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>Home | Portfolio | {detail.subtitle}</p>
              <div className="flex flex-wrap gap-4 mt-6">
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noreferrer" onClick={onUiClick} onMouseEnter={onUiHover} className={`px-4 py-2 rounded-xl font-mono text-xs font-bold border ${isDark ? 'border-white/10 text-gray-100 hover:bg-white/5' : 'border-slate-200 text-slate-800 hover:bg-slate-50'}`}>
                    View Live Project
                  </a>
                ) : null}
                {project.githubLink ? (
                  <a href={project.githubLink} target="_blank" rel="noreferrer" onClick={onUiClick} onMouseEnter={onUiHover} className={`px-4 py-2 rounded-xl font-mono text-xs font-bold border ${isDark ? 'border-white/10 text-gray-100 hover:bg-white/5' : 'border-slate-200 text-slate-800 hover:bg-slate-50'}`}>
                    GitHub Repository
                  </a>
                ) : null}
              </div>
            </div>

            <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <h2 className="text-xs font-mono uppercase tracking-[0.2em] text-cyan-500 mb-5">Tech Stack</h2>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((item) => (
                  <TechBadge key={`${project.title}-detail-${item}`} tech={item} isDark={isDark} />
                ))}
              </div>
            </div>

            <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Problem to Outcome</h2>
              <div className="grid md:grid-cols-3 gap-4">
                <div className={`rounded-xl border p-5 ${isDark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'}`}>
                  <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-500 mb-3">Problem</p>
                  <p className={`${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{detail.goal}</p>
                </div>
                <div className={`rounded-xl border p-5 ${isDark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'}`}>
                  <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-500 mb-3">Approach</p>
                  <p className={`${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{detail.architecture[0]}</p>
                </div>
                <div className={`rounded-xl border p-5 ${isDark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'}`}>
                  <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-500 mb-3">Outcome</p>
                  <p className={`${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{project.impactStat || "Production-grade delivery with measurable quality improvements."}</p>
                </div>
              </div>
            </div>

            <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Overview</h2>
              <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{detail.overview}</p>
            </div>

            <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Goal</h2>
              <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{detail.goal}</p>
            </div>

            <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-5">My Role</h2>
              <ul className={`space-y-3 list-disc pl-6 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                {detail.role.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-5">Architecture Overview</h2>
              <ul className={`space-y-3 list-disc pl-6 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                {detail.architecture.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Core Modules</h2>
              <div className="space-y-8">
                {detail.modules.map((module) => (
                  <div key={module.title} className={`rounded-xl border p-5 ${isDark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-slate-50'}`}>
                    <h3 className="font-display text-2xl font-bold mb-3">{module.title}</h3>
                    <ul className={`space-y-2 list-disc pl-6 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                      {module.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-5">Performance and Optimization</h2>
              <ul className={`space-y-3 list-disc pl-6 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                {detail.performance.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>

            {trustSignals.length ? (
              <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
                <h2 className="text-3xl md:text-4xl font-display font-bold mb-5">Why This Builds Hiring Confidence</h2>
                <ul className={`space-y-3 list-disc pl-6 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                  {trustSignals.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            ) : null}

            <div className={`rounded-2xl border p-6 md:p-8 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Closing Thoughts</h2>
              <p className={`text-lg leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>{detail.closing}</p>
            </div>
          </div>

          <aside className="lg:sticky lg:top-28 space-y-6">
            <div className={`rounded-2xl border overflow-hidden ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <div className={`aspect-video w-full bg-gradient-to-br ${project.color} p-6 flex flex-col justify-end`}>
                <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/80 mb-2">Project Snapshot</p>
                <p className="text-white font-display text-2xl font-bold tracking-tight">{project.title}</p>
              </div>
            </div>
            <div className={`rounded-2xl border p-5 ${isDark ? 'border-white/10 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
              <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-cyan-500 mb-4">Execution Signals</p>
              <div className="space-y-3">
                <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                  <ShieldCheck className="w-4 h-4 text-cyan-500" />
                  Production-minded design decisions
                </div>
                <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                  <Gauge className="w-4 h-4 text-cyan-500" />
                  Performance and reliability focus
                </div>
                <div className={`flex items-center gap-3 text-sm ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                  <CheckCircle2 className="w-4 h-4 text-cyan-500" />
                  End-to-end feature ownership
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export {
  FontStyles,
  CustomCursor,
  BackgroundGrid,
  Navbar,
  Hero,
  HeroBridgeShowcase,
  PlaygroundSection,
  ProjectCard,
  ProjectDetailPage,
};
