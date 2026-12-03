import { motion } from 'framer-motion';
import {
  ArrowDown,
  MapPin,
  Sparkles,
  ArrowUpRight,
  Mail,
  FileText,
  Download,
  Globe,
} from 'lucide-react';
import { FaGithub, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';
import { useTypewriter } from '../hooks/useTypewriter';
import DhakaTime from './DhakaTime';
import ThreeBackground from './ThreeBackground';
import ParticleBackground from './ParticleBackground';
import WebGLErrorBoundary from './WebGLErrorBoundary';
import Tilt3DCard from './Tilt3DCard';

const stats = [
  { value: '5+', label: 'Years Experience', live: true },
  { value: '61+', label: 'Public Projects & Repos', live: false },
  { value: 'OPEN', label: 'Available For Hire', live: true },
];

const socials = [
  { icon: FaGithub, href: 'https://github.com/bdshroud', label: 'GitHub' },
  { icon: Globe, href: 'https://next-gentech.co.uk', label: 'Website' },
  { icon: FaWhatsapp, href: 'https://wa.me/8801771472632', label: 'WhatsApp' },
  { icon: FaXTwitter, href: 'https://twitter.com/bdShroud', label: 'Twitter/X' },
  { icon: Mail, href: 'mailto:business.bdshroud@gmail.com', label: 'Email' },
];

export default function Hero({ onOpenResume }) {
  const typed = useTypewriter();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden theme-main-bg theme-text-main flex flex-col justify-center"
    >
      {/* 3D Interactive Three.js Background (Liquid TorusKnot + Floating Polyhedra) */}
      <WebGLErrorBoundary>
        <ThreeBackground />
      </WebGLErrorBoundary>

      {/* Ambient Floating Particles */}
      <ParticleBackground />

      {/* Top Banner Subhead */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 mb-6 sm:mb-8 flex items-center justify-between text-[11px] sm:text-xs font-mono tracking-widest uppercase border-b theme-border pb-3 relative z-10">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="w-2 h-2 rounded-full animate-pulse flex-shrink-0"
            style={{ backgroundColor: 'var(--accent)' }}
          />
          <span className="font-bold theme-text-accent truncate">
            FULL STACK &amp; AI SOFTWARE DEVELOPER
          </span>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="px-2.5 sm:px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 font-bold flex items-center gap-1.5 text-[10px] sm:text-[11px] font-mono tracking-wider">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <span>OPEN FOR WORK</span>
          </div>

          <div className="hidden sm:flex items-center gap-3 theme-text-muted">
            <span className="opacity-40">•</span>
            <DhakaTime />
            <span className="opacity-40">•</span>
            <div className="flex items-center gap-1.5">
              <Sparkles size={12} className="theme-text-accent" />
              <span>3D INTERACTIVE RESUME</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Hero Container */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-8 relative">
        {/* Massive Background Billboard Typography */}
        <div className="absolute top-[22%] md:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-screen text-center pointer-events-none select-none z-0 overflow-hidden">
          <h2
            className="font-billboard text-[23vw] sm:text-[19vw] md:text-[17vw] leading-none tracking-tight font-black whitespace-nowrap transition-colors duration-300"
            style={{
              color: 'var(--billboard-color)',
              opacity: 'var(--billboard-opacity)',
            }}
          >
            PORTFOLIO
          </h2>
        </div>

        {/* ================================================================ */}
        {/* MOBILE & SMALL TABLET LAYOUT (< md)                              */}
        {/* ================================================================ */}
        <div className="md:hidden space-y-5 relative z-10">
          <div className="grid grid-cols-12 gap-3 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="col-span-7 space-y-2 pr-1"
            >
              <p className="font-serif-italic text-lg xs:text-xl theme-text-accent tracking-wide">
                Hello, I&apos;m
              </p>
              <h1 className="font-billboard text-3xl xs:text-4xl sm:text-5xl theme-text-main tracking-wide leading-[0.92]">
                MOHAMMAD<br />
                <span className="theme-text-accent">YASIN</span>
              </h1>
              <p className="text-[10px] font-bold tracking-wider theme-text-accent font-mono uppercase min-h-[1.4em]">
                {typed || 'Full Stack Developer'}
                <span className="animate-pulse">|</span>
              </p>

              <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider">
                <MapPin size={11} className="theme-text-accent flex-shrink-0" />
                <span className="font-semibold theme-text-main truncate">Bangladesh • Global Remote</span>
              </div>

              <div className="flex flex-col xs:flex-row gap-1.5 pt-1.5">
                <button
                  type="button"
                  onClick={() => scrollTo('projects')}
                  className="btn-theme-primary px-3 py-2 rounded-xl text-[10px] xs:text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-1 cursor-pointer shadow-md"
                >
                  <span>Works</span>
                  <ArrowUpRight size={12} />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenResume && onOpenResume('web')}
                  className="btn-theme-secondary px-2.5 py-2 rounded-xl text-[10px] xs:text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <FileText size={12} />
                  <span>Resume</span>
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                <a
                  href="/Resume.pdf"
                  download="Mohammad_Yasin_Resume.pdf"
                  className="px-2.5 py-1 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 text-[10px] font-mono font-bold inline-flex items-center gap-1"
                >
                  <Download size={10} />
                  <span>Download PDF</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="col-span-5 flex flex-col items-center justify-center relative"
            >
              <Tilt3DCard maxTilt={10} scale={1.03} className="w-full max-w-[190px] xs:max-w-[215px]">
                <div
                  id="hero-portrait-mobile"
                  className="relative w-full aspect-[3/4] mx-auto flex items-end justify-center rounded-2xl overflow-hidden shadow-2xl"
                  style={{
                    border: '1.5px solid var(--portrait-border)',
                    backgroundColor: 'var(--bg-card)',
                  }}
                >
                  <img
                    src="/images/me.jpg"
                    alt="Mohammad Yasin - Full Stack & AI Developer"
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      e.currentTarget.src = 'https://avatars.githubusercontent.com/u/67956315?v=4';
                    }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'linear-gradient(to top, rgba(8,10,14,0.88) 0%, transparent 45%)',
                    }}
                  />
                  <div className="absolute bottom-2 left-2 right-2 p-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/15 flex items-center justify-between">
                    <span className="text-[9px] font-mono text-white font-bold truncate">
                      M. Yasin
                    </span>
                    <span
                      className="text-[8px] font-mono px-1.5 py-0.5 rounded font-bold uppercase"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: 'var(--btn-primary-text)',
                      }}
                    >
                      AI DEV
                    </span>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          </div>

          <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
            I build professional Full Stack &amp; AI-powered software solutions. Passionate about custom AI software, clean architecture, and delivering real-world digital products via{' '}
            <a
              href="https://next-gentech.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="theme-text-accent underline"
            >
              next-gentech.co.uk
            </a>
            .
          </p>

          <div className="grid grid-cols-3 gap-2 pt-1">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl border theme-border text-center flex flex-col justify-center neu-card"
              >
                <p className="font-billboard text-2xl xs:text-3xl theme-text-accent tracking-tight leading-none font-bold">
                  {stat.value}
                </p>
                <p className="text-[9px] font-mono uppercase tracking-wider theme-text-main mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-2xl border theme-border flex items-center justify-between neu-card">
            <div className="flex items-center gap-2">
              {socials.map((soc) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target={soc.href.startsWith('http') ? '_blank' : undefined}
                    rel={soc.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="w-9 h-9 rounded-xl border theme-border flex items-center justify-center theme-text-muted hover:theme-text-accent transition-all"
                    style={{ backgroundColor: 'var(--bg-surface)' }}
                    aria-label={soc.label}
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => scrollTo('projects')}
              className="inline-flex items-center gap-1.5 text-[10px] font-mono theme-text-muted hover:theme-text-accent uppercase tracking-widest cursor-pointer"
            >
              <span>Scroll</span>
              <ArrowDown size={12} className="theme-text-accent animate-bounce" />
            </button>
          </div>
        </div>

        {/* ================================================================ */}
        {/* DESKTOP LAYOUT (md+): 3-Column 3D Billboard Showcase             */}
        {/* ================================================================ */}
        <div className="hidden md:grid md:grid-cols-12 gap-6 lg:gap-8 items-center relative z-10">
          {/* Left Column (4 cols) */}
          <div className="md:col-span-4 text-left space-y-4 lg:space-y-6">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-1"
            >
              <p className="font-serif-italic text-3xl theme-text-accent tracking-wide">
                Hello, I&apos;m
              </p>
              <h1 className="font-billboard text-5xl lg:text-7xl xl:text-[5.25rem] theme-text-main tracking-wide leading-[0.9]">
                MOHAMMAD<br />
                <span className="theme-text-accent">YASIN</span>
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="space-y-3"
            >
              <p className="text-sm font-bold tracking-widest theme-text-accent font-mono uppercase min-h-[1.5em]">
                I&apos;m a {typed}
                <span className="animate-pulse">|</span>
              </p>
              <p className="text-sm theme-text-muted leading-relaxed">
                I build professional Full Stack &amp; AI-powered software solutions. Passionate about custom AI software, clean architecture, and delivering real-world digital products.
              </p>

              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider pt-1">
                <MapPin size={14} className="theme-text-accent flex-shrink-0" />
                <span className="font-semibold theme-text-main">Bangladesh • Remote Globally</span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="btn-theme-primary px-5 py-3 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg"
              >
                <span>View My Work</span>
                <ArrowUpRight size={14} />
              </button>

              <button
                type="button"
                onClick={() => onOpenResume && onOpenResume('web')}
                className="btn-theme-secondary px-4 py-3 rounded-xl text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <FileText size={14} />
                <span>Interactive Resume</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="flex flex-wrap items-center gap-2"
            >
              <a
                href="/Resume.pdf"
                download="Mohammad_Yasin_Resume.pdf"
                className="px-3.5 py-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-all text-[11px] font-mono font-bold inline-flex items-center gap-1.5"
              >
                <Download size={12} />
                <span>Download Resume PDF</span>
              </a>
              <a
                href="https://next-gentech.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-1.5 rounded-xl border theme-border text-[11px] font-mono font-bold theme-text-main hover:theme-border-hover transition-all inline-flex items-center gap-1.5"
                style={{ backgroundColor: 'var(--bg-card)' }}
              >
                <Globe size={12} className="theme-text-accent" />
                <span>next-gentech.co.uk</span>
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="flex items-center gap-2.5 pt-1"
            >
              {socials.map((soc) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target={soc.href.startsWith('http') ? '_blank' : undefined}
                    rel={soc.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="w-10 h-10 rounded-xl border theme-border flex items-center justify-center theme-text-muted hover:theme-text-accent hover:scale-110 transition-all"
                    style={{ backgroundColor: 'var(--bg-card)' }}
                    aria-label={soc.label}
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </motion.div>
          </div>

          {/* Center Column (4 cols): 3D Tilting Framed Portrait Card */}
          <div className="md:col-span-4 flex flex-col items-center justify-center relative w-full">
            <Tilt3DCard maxTilt={12} scale={1.03} className="w-full max-w-[290px] lg:max-w-[350px]">
              <motion.div
                id="hero-portrait-desktop"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
                className="relative w-full aspect-[3/4] mx-auto flex items-end justify-center rounded-[28px] overflow-hidden shadow-2xl"
                style={{
                  border: '1.5px solid var(--portrait-border)',
                  backgroundColor: 'var(--bg-card)',
                  boxShadow: '0 25px 60px rgba(0,0,0,0.5), 0 0 40px var(--accent-subtle)',
                }}
              >
                <img
                  src="/images/me.jpg"
                  alt="Mohammad Yasin - Full Stack & AI Developer"
                  className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = 'https://avatars.githubusercontent.com/u/67956315?v=4';
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(8, 10, 14, 0.92) 0%, rgba(8, 10, 14, 0.25) 38%, transparent 70%)',
                  }}
                />

                {/* Top Floating 3D Pill */}
                <div
                  className="hidden lg:flex absolute top-3.5 right-3.5 px-3 py-1.5 rounded-xl backdrop-blur-md border items-center gap-1.5 shadow-lg"
                  style={{
                    backgroundColor: 'rgba(10, 12, 18, 0.82)',
                    borderColor: 'rgba(255, 255, 255, 0.14)',
                    transform: 'translateZ(25px)',
                  }}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] font-mono text-white font-bold tracking-wider">
                    5+ YRS • 61+ PROJECTS
                  </span>
                </div>

                {/* Docked Name Badge */}
                <div
                  className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between p-2.5 rounded-xl backdrop-blur-md border shadow-xl"
                  style={{
                    backgroundColor: 'rgba(10, 10, 14, 0.9)',
                    borderColor: 'rgba(255, 255, 255, 0.14)',
                    transform: 'translateZ(20px)',
                  }}
                >
                  <span className="text-[11px] font-mono text-white font-bold tracking-wider truncate">
                    Mohammad Yasin
                  </span>
                  <span
                    className="text-[10px] font-mono px-2.5 py-0.5 rounded-md font-bold uppercase flex-shrink-0"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--btn-primary-text)',
                    }}
                  >
                    FULL STACK &amp; AI
                  </span>
                </div>
              </motion.div>
            </Tilt3DCard>
          </div>

          {/* Right Column (4 cols): Statement & Vertical Billboard Stats */}
          <div className="md:col-span-4 text-right space-y-6 lg:space-y-8 w-full">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-end gap-2 theme-text-accent font-mono text-xs">
                <Sparkles size={12} />
                <span className="uppercase tracking-widest theme-text-muted">STATEMENT</span>
              </div>
              <p className="text-sm theme-text-muted leading-relaxed max-w-xs ml-auto">
                Turning complex business requirements into custom AI software, modern web platforms, and high-converting digital products.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="space-y-5 pt-2"
            >
              {stats.map((stat, idx) => (
                <div key={idx} className="border-b theme-border pb-3.5 last:border-b-0 text-right">
                  <p className="font-billboard text-4xl lg:text-5xl xl:text-6xl theme-text-accent tracking-tight leading-none font-bold">
                    {stat.value}
                  </p>
                  <p className="text-xs font-mono uppercase tracking-widest theme-text-main mt-1.5 flex items-center justify-end gap-1.5">
                    <span>{stat.label}</span>
                    {stat.live && (
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                    )}
                  </p>
                </div>
              ))}
            </motion.div>

            <div className="pt-2 text-right">
              <button
                type="button"
                onClick={() => scrollTo('about')}
                className="inline-flex items-center gap-2 text-xs font-mono theme-text-muted hover:theme-text-accent transition-colors uppercase tracking-widest cursor-pointer"
              >
                <span>Scroll to Explore</span>
                <ArrowDown size={14} className="theme-text-accent animate-bounce" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
