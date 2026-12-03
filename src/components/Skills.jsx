import { useRef, useState, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiTailwindcss,
  SiMongodb,
  SiPostgresql,
  SiFirebase,
  SiDocker,
  SiGit,
  SiGithub,
  SiFigma,
  SiVite,
  SiThreedotjs,
  SiOpenai,
  SiVercel,
  SiNetlify,
} from 'react-icons/si';
import { FaHtml5, FaCss3Alt } from 'react-icons/fa6';
import { TbBrandVscode } from 'react-icons/tb';
import { Sparkles, Terminal, CheckCircle2, Globe, Grid, BarChart3 } from 'lucide-react';
import TechStack3DBackground from './TechStack3DBackground';
import TechStack3DGlobe from './TechStack3DGlobe';
import WebGLErrorBoundary from './WebGLErrorBoundary';
import { useTheme } from '../context/ThemeContext';

const THEME_WIREFRAME_HEX = {
  'neon-growth': 0x84cc16,
  'aurora-velvet': 0xa855f7,
  'crimson-bold': 0xef4444,
  'mono-studio': 0xf43f5e,
  'editorial-ivory': 0x10b981,
};

const ALL_TECH_LIST = [
  // Core & Frontend (from Mohammad Yasin's skills.js + 3D/AI stack)
  { id: 'html', name: 'HTML5', icon: FaHtml5, color: '#E34F26', category: 'frontend', level: 92 },
  { id: 'css', name: 'CSS3', icon: FaCss3Alt, color: '#1572B6', category: 'frontend', level: 88 },
  { id: 'javascript', name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E', category: 'frontend', level: 85 },
  { id: 'typescript', name: 'TypeScript', icon: SiTypescript, color: '#3178C6', category: 'frontend', level: 80 },
  { id: 'react', name: 'React.js', icon: SiReact, color: '#61DAFB', category: 'frontend', level: 82 },
  { id: 'nextjs', name: 'Next.js', icon: SiNextdotjs, color: '#FFFFFF', category: 'frontend', level: 75 },
  { id: 'tailwind', name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4', category: 'frontend', level: 80 },
  { id: 'threejs', name: 'Three.js 3D', icon: SiThreedotjs, color: '#84CC16', category: 'frontend', level: 78 },

  // Backend & Databases
  { id: 'nodejs', name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E', category: 'backend', level: 80 },
  { id: 'express', name: 'Express.js', icon: SiExpress, color: '#E2E8F0', category: 'backend', level: 78 },
  { id: 'python', name: 'Python', icon: SiPython, color: '#387EB8', category: 'backend', level: 72 },
  { id: 'mongodb', name: 'MongoDB', icon: SiMongodb, color: '#47A248', category: 'backend', level: 74 },
  { id: 'postgresql', name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1', category: 'backend', level: 70 },
  { id: 'firebase', name: 'Firebase', icon: SiFirebase, color: '#FFCA28', category: 'backend', level: 68 },

  // Tools, AI & Deployment
  { id: 'ai', name: 'AI / LLM APIs', icon: SiOpenai, color: '#10B981', category: 'tools', level: 82 },
  { id: 'git', name: 'Git', icon: SiGit, color: '#F05032', category: 'tools', level: 90 },
  { id: 'github', name: 'GitHub', icon: SiGithub, color: '#F0F6FC', category: 'tools', level: 90 },
  { id: 'docker', name: 'Docker', icon: SiDocker, color: '#2496ED', category: 'tools', level: 76 },
  { id: 'figma', name: 'Figma', icon: SiFigma, color: '#F24E1E', category: 'tools', level: 82 },
  { id: 'vscode', name: 'VS Code', icon: TbBrandVscode, color: '#007ACC', category: 'tools', level: 85 },
  { id: 'vite', name: 'Vite', icon: SiVite, color: '#646CFF', category: 'tools', level: 78 },
  { id: 'vercel', name: 'Vercel', icon: SiVercel, color: '#FFFFFF', category: 'tools', level: 85 },
  { id: 'netlify', name: 'Netlify', icon: SiNetlify, color: '#00C7B7', category: 'tools', level: 82 },
];

const TECH_REGISTRY = ALL_TECH_LIST.reduce((acc, item) => {
  acc[item.id] = item;
  return acc;
}, {});

// 3D Pyramid Contour: 8 -> 7 -> 5 -> 3 (23 items)
const DESKTOP_ROWS = [
  ['html', 'css', 'javascript', 'typescript', 'react', 'nextjs', 'tailwind', 'threejs'],
  ['nodejs', 'express', 'python', 'mongodb', 'postgresql', 'firebase', 'ai'],
  ['git', 'github', 'docker', 'figma', 'vscode'],
  ['vite', 'vercel', 'netlify'],
];

const MOBILE_ROWS = [
  ['html', 'css', 'javascript', 'typescript', 'react'],
  ['nextjs', 'tailwind', 'threejs', 'nodejs', 'express'],
  ['python', 'mongodb', 'postgresql', 'firebase', 'ai'],
  ['git', 'github', 'docker', 'figma', 'vscode'],
  ['vite', 'vercel', 'netlify'],
];

const CATEGORY_FILTERS = [
  { id: 'ALL', label: 'All Technologies' },
  { id: 'frontend', label: 'Frontend & 3D' },
  { id: 'backend', label: 'Backend & DB' },
  { id: 'tools', label: 'AI & Tools' },
];

function SharpSquircleTechTile({ tech, isDesktop }) {
  const [hovered, setHovered] = useState(false);
  const Icon = tech.icon;

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative group flex flex-col items-center justify-center cursor-pointer select-none transition-all duration-200 ${
        isDesktop
          ? 'w-[78px] h-[88px] sm:w-[86px] sm:h-[96px] lg:w-[94px] lg:h-[104px] rounded-2xl p-2'
          : 'w-[54px] h-[62px] xs:w-[60px] xs:h-[68px] rounded-xl p-1.5'
      }`}
      style={{
        backgroundColor: hovered ? '#151928' : '#0c0f18',
        border: hovered ? `1.5px solid ${tech.color}` : '1px solid rgba(255, 255, 255, 0.12)',
        boxShadow: isDesktop
          ? hovered
            ? `0 0 26px ${tech.color}55, 0 12px 24px rgba(0, 0, 0, 0.8), inset 0 1px 1px rgba(255,255,255,0.25)`
            : '0 4px 12px rgba(0, 0, 0, 0.45), inset 0 1px 1px rgba(255,255,255,0.06)'
          : '0 2px 6px rgba(0, 0, 0, 0.35)',
        transform: hovered
          ? 'translateZ(28px) translateY(-6px) scale(1.12)'
          : 'translateZ(0px) translateY(0px) scale(1)',
        zIndex: hovered ? 40 : 10,
        transformStyle: isDesktop ? 'preserve-3d' : 'flat',
        willChange: 'transform',
      }}
    >
      <div className="absolute inset-x-0 top-0 h-[35%] bg-gradient-to-b from-white/15 to-transparent rounded-t-2xl pointer-events-none" />

      <div
        className="transition-transform duration-200 group-hover:scale-110 flex items-center justify-center"
        style={{
          filter: hovered
            ? `drop-shadow(0 0 10px ${tech.color})`
            : 'drop-shadow(0 1px 2px rgba(0,0,0,0.6))',
        }}
      >
        <Icon
          className={isDesktop ? 'text-2xl sm:text-[28px] lg:text-[32px]' : 'text-[20px] xs:text-[22px]'}
          style={{ color: tech.color }}
        />
      </div>

      <span
        className={`font-mono text-center tracking-tight truncate max-w-full font-bold transition-colors duration-150 ${
          isDesktop ? 'mt-1.5 text-[10px] sm:text-[11px]' : 'mt-1 text-[8px] xs:text-[9px]'
        }`}
        style={{
          color: hovered ? '#FFFFFF' : '#E2E8F0',
          textShadow: hovered ? `0 0 8px ${tech.color}` : '0 1px 2px rgba(0,0,0,0.9)',
        }}
      >
        {tech.name}
      </span>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-40px' });
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState('ALL');
  const [viewMode, setViewMode] = useState('matrix'); // 'matrix' | 'globe' | 'bars'
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const filteredCategoryItems = useMemo(() => {
    if (activeCategory === 'ALL') return ALL_TECH_LIST;
    return ALL_TECH_LIST.filter((tech) => tech.category === activeCategory);
  }, [activeCategory]);

  const activeLabel = useMemo(() => {
    return CATEGORY_FILTERS.find((c) => c.id === activeCategory)?.label || 'All Technologies';
  }, [activeCategory]);

  const handleMouseMovePlane = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateY = (x / (rect.width / 2)) * 6;
    const rotateX = -(y / (rect.height / 2)) * 6;
    setTilt({ rotateX, rotateY });
  };

  const handleMouseLeavePlane = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const wireframeHex = THEME_WIREFRAME_HEX[theme] || 0x84cc16;

  return (
    <section
      id="skills"
      ref={ref}
      className="py-16 sm:py-24 relative overflow-hidden bg-[#06080d] text-white border-t border-white/10 select-none"
    >
      {/* 3D ROTATING WIREFRAME CYBER GLOBE IN BACKGROUND */}
      <WebGLErrorBoundary>
        <TechStack3DBackground inView={inView} accentHex={wireframeHex} />
      </WebGLErrorBoundary>

      {/* Atmospheric Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[850px] h-[450px] sm:h-[650px] rounded-full blur-[130px] opacity-30"
          style={{
            background:
              'radial-gradient(circle, rgba(16,185,129,0.32) 0%, rgba(6,182,212,0.18) 40%, rgba(132,204,22,0.1) 70%, transparent 100%)',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center justify-center text-center mb-6 sm:mb-8"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] sm:text-xs font-mono font-medium tracking-wider uppercase mb-3 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <Sparkles size={12} className="text-emerald-400 animate-pulse" />
            <span>Interactive 3D Engineering Matrix</span>
          </div>

          <h2
            className="font-billboard text-4xl sm:text-6xl font-extrabold tracking-widest uppercase"
            style={{
              letterSpacing: '0.12em',
              background: 'linear-gradient(180deg, #FFFFFF 0%, #A7F3D0 55%, #10B981 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            FULL STACK SKILLS
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-stone-300 font-mono tracking-wide max-w-xl">
            Interactive 3D tech pyramid, rotatable 3D sphere, and proficiency metrics — hover or drag to explore.
          </p>
        </motion.div>

        {/* Controls Bar: View Mode Switcher + Category Filters */}
        <div className="flex flex-col items-center gap-4 mb-8">
          {/* 3D View Mode Switcher */}
          <div className="inline-flex items-center p-1 rounded-full bg-[#0e121c] border border-white/15 shadow-lg">
            {[
              { id: 'matrix', label: '3D Matrix', icon: Grid },
              { id: 'globe', label: '3D Sphere', icon: Globe },
              { id: 'bars', label: 'Proficiency', icon: BarChart3 },
            ].map((m) => {
              const Icon = m.icon;
              const active = viewMode === m.id;
              return (
                <button
                  type="button"
                  key={m.id}
                  onClick={() => setViewMode(m.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                    active
                      ? 'bg-emerald-500 text-stone-950 shadow-md'
                      : 'text-stone-300 hover:text-white'
                  }`}
                >
                  <Icon size={13} />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 px-2">
            {CATEGORY_FILTERS.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  type="button"
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium tracking-wide transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/60 shadow-[0_0_15px_rgba(16,185,129,0.3)] font-bold'
                      : 'bg-[#0e121c] text-stone-300 border-white/10 hover:border-emerald-500/40 hover:text-white'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* STAGE */}
        {viewMode === 'globe' ? (
          <TechStack3DGlobe items={ALL_TECH_LIST} activeCategory={activeCategory} inView={inView} />
        ) : viewMode === 'bars' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {filteredCategoryItems.map((tech) => {
              const Icon = tech.icon;
              return (
                <div
                  key={`bar-${tech.id}`}
                  className="p-5 rounded-2xl bg-[#0c0f18]/90 border border-white/10 hover:border-emerald-500/50 transition-all flex items-center gap-4 group hover:-translate-y-1"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10"
                    style={{ backgroundColor: `${tech.color}18` }}
                  >
                    <Icon className="text-2xl" style={{ color: tech.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-mono text-sm font-bold text-white truncate">{tech.name}</h4>
                      <span className="font-mono text-xs font-bold text-emerald-400">{tech.level}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${tech.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, ease: 'easeOut' }}
                        className="h-full rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${tech.color}, #10b981)`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            onMouseMove={handleMouseMovePlane}
            onMouseLeave={handleMouseLeavePlane}
            className="relative mx-auto transition-transform duration-300 ease-out min-h-[340px] flex items-center justify-center"
            style={{
              perspective: '1400px',
              transformStyle: 'preserve-3d',
            }}
          >
            <AnimatePresence mode="wait">
              {activeCategory !== 'ALL' ? (
                <motion.div
                  key={`cat-${activeCategory}`}
                  initial={{ opacity: 0, y: 15, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -15, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="w-full flex flex-col items-center justify-center relative z-10"
                >
                  <div className="mb-6 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                    <CheckCircle2 size={13} className="text-emerald-400" />
                    <span className="font-bold">{filteredCategoryItems.length}</span>
                    <span>Technologies in {activeLabel}</span>
                  </div>

                  <div
                    className="flex flex-wrap items-center justify-center gap-3 max-w-3xl mx-auto px-4"
                    style={{
                      transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {filteredCategoryItems.map((tech) => (
                      <SharpSquircleTechTile key={`cat-item-${tech.id}`} tech={tech} isDesktop={true} />
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="all-pyramid"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="w-full"
                >
                  {/* Desktop Pyramid */}
                  <div
                    className="hidden md:flex flex-col items-center justify-center gap-3 mx-auto relative z-10 transition-transform duration-200 ease-out"
                    style={{
                      transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                      transformStyle: 'preserve-3d',
                    }}
                  >
                    {DESKTOP_ROWS.map((rowTechIds, rowIndex) => (
                      <div
                        key={`desktop-row-${rowIndex}`}
                        className="flex flex-nowrap items-center justify-center gap-2.5"
                        style={{ transformStyle: 'preserve-3d' }}
                      >
                        {rowTechIds.map((id) => {
                          const tech = TECH_REGISTRY[id];
                          if (!tech) return null;
                          return <SharpSquircleTechTile key={`dt-${tech.id}`} tech={tech} isDesktop={true} />;
                        })}
                      </div>
                    ))}
                  </div>

                  {/* Mobile Pyramid */}
                  <div className="flex md:hidden flex-col items-center justify-center gap-2 mx-auto relative z-10">
                    {MOBILE_ROWS.map((rowTechIds, rowIndex) => (
                      <div
                        key={`mobile-row-${rowIndex}`}
                        className="flex flex-nowrap items-center justify-center gap-1.5 w-full"
                      >
                        {rowTechIds.map((id) => {
                          const tech = TECH_REGISTRY[id];
                          if (!tech) return null;
                          return <SharpSquircleTechTile key={`mob-${tech.id}`} tech={tech} isDesktop={false} />;
                        })}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="mt-10 sm:mt-12 flex items-center justify-center gap-2 text-xs font-mono text-emerald-400">
          <Terminal size={14} />
          <span>{ALL_TECH_LIST.length} Core Production Technologies Indexed</span>
        </div>
      </div>
    </section>
  );
}
