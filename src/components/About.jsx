import { motion } from 'framer-motion';
import {
  Quote,
  CheckCircle2,
  MapPin,
  Layers,
  Server,
  Rocket,
  Sparkles,
  ArrowUpRight,
  Laptop,
  Mail,
  Download,
} from 'lucide-react';
import DhakaTime from './DhakaTime';
import Tilt3DCard from './Tilt3DCard';

const pillars = [
  {
    icon: Layers,
    title: 'FRONTEND DEVELOPMENT',
    desc: 'React.js, Next.js, Vue.js, Tailwind CSS, and Context API paired with interactive 3D interfaces.',
  },
  {
    icon: Server,
    title: 'BACKEND & DATABASES',
    desc: 'Node.js, Express.js, MongoDB, Mongoose, RESTful APIs, JWT, Better-Auth, and PHP.',
  },
  {
    icon: Rocket,
    title: 'DEPLOYED PRODUCTS',
    desc: 'Production apps shipped to Vercel & Render including EquipLoop, Shongjog Events, and Bazar Dor.',
  },
];

const tags = [
  'Chattogram, Bangladesh',
  'React.js & Next.js',
  'Node.js & MongoDB',
  'BBS Business Studies',
  'Bangla (Native)',
  'English (Professional)',
];

export default function About() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 theme-main-bg theme-text-main border-t theme-border relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="border-b theme-border pb-4 mb-10 sm:mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-3"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-widest theme-text-accent font-bold mb-1 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>GET TO KNOW ME</span>
            </p>
            <h2 className="font-billboard text-3xl xs:text-4xl sm:text-6xl theme-text-main tracking-wide">
              ABOUT MOHAMMAD <span className="theme-text-accent">YASIN</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 text-xs font-mono theme-text-muted">
            <DhakaTime />
            <div className="flex items-center gap-1.5">
              <MapPin size={13} className="theme-text-accent flex-shrink-0" />
              <span>Chattogram, Bangladesh</span>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: 3D Portrait Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 relative"
          >
            <Tilt3DCard maxTilt={8} scale={1.02}>
              <div
                className="relative max-w-[320px] sm:max-w-sm mx-auto md:max-w-none aspect-[4/5] rounded-[32px] overflow-hidden shadow-2xl group"
                style={{
                  border: '1.5px solid var(--portrait-border)',
                  backgroundColor: 'var(--bg-card)',
                }}
              >
                <img
                  src="/images/me.jpg"
                  alt="Mohammad Yasin"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.currentTarget.src = 'https://avatars.githubusercontent.com/u/67956315?v=4';
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(0,0,0,0.88) 0%, rgba(0,0,0,0.2) 40%, transparent 70%)',
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-2xl bg-black/75 backdrop-blur-xl border border-white/15 text-white shadow-xl flex items-center justify-between">
                  <div className="min-w-0 pr-2">
                    <p className="text-sm font-bold tracking-wide text-white truncate">
                      Mohammad Yasin
                    </p>
                    <p className="text-[10px] text-white/75 font-mono flex items-center gap-1 mt-0.5 truncate">
                      <MapPin size={11} className="text-emerald-400 flex-shrink-0" />
                      <span className="truncate">Chattogram, Bangladesh</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[10px] font-mono font-bold uppercase flex-shrink-0">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>AVAILABLE</span>
                  </div>
                </div>
              </div>
            </Tilt3DCard>

            <div className="mt-4 p-3.5 rounded-2xl neu-card flex items-center justify-between gap-3 text-xs font-mono">
              <div className="flex items-center gap-2 min-w-0">
                <Laptop size={14} className="theme-text-accent flex-shrink-0" />
                <span className="text-[11px] theme-text-muted truncate">
                  React, Next.js, Node.js, MongoDB &amp; Better-Auth
                </span>
              </div>
              <span
                className="text-[10px] font-bold px-2 py-0.5 rounded-md border flex-shrink-0"
                style={{
                  backgroundColor: 'var(--accent-subtle)',
                  color: 'var(--accent)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                FULL STACK
              </span>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="md:col-span-7 space-y-6"
          >
            <div className="space-y-3">
              <span className="text-xs font-mono uppercase tracking-widest theme-text-accent font-bold flex items-center gap-1.5">
                <Sparkles size={13} />
                <span>FULL STACK WEB DEVELOPER</span>
              </span>

              <h3 className="font-billboard text-2xl sm:text-4xl xl:text-5xl theme-text-main leading-[1.06]">
                CRAFTING FULL-STACK WEB PLATFORMS &amp; DATA-DRIVEN DIGITAL SOLUTIONS
              </h3>

              <p className="text-sm sm:text-base theme-text-muted leading-relaxed pt-1">
                Hi! I&apos;m <strong className="theme-text-main">Mohammad Yasin</strong>, a Full Stack Web Developer based in Chattogram, Bangladesh, holding a BBS Pass in Business Studies from National University (2015–2017).
              </p>

              <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                I combine detail-oriented business and market analysis discipline with hands-on full-stack engineering — building commercial marketplaces like <strong className="theme-text-main">EquipLoop</strong>, civic volunteer platforms like <strong className="theme-text-main">Shongjog Events</strong>, and real-time analytics trackers like <strong className="theme-text-main">Bazar Dor</strong>.
              </p>
            </div>

            {/* 3 Core Architecture Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {pillars.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <Tilt3DCard key={pillar.title} maxTilt={8} scale={1.02} className="rounded-2xl">
                    <div className="p-4 rounded-2xl neu-card h-full space-y-2">
                      <div
                        className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: 'var(--accent-subtle)',
                          color: 'var(--accent)',
                        }}
                      >
                        <Icon size={18} />
                      </div>
                      <p className="text-xs font-bold font-mono theme-text-main uppercase">
                        {pillar.title}
                      </p>
                      <p className="text-[11px] theme-text-muted leading-relaxed">{pillar.desc}</p>
                    </div>
                  </Tilt3DCard>
                );
              })}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold border theme-border"
                  style={{
                    backgroundColor: 'var(--accent-subtle)',
                    color: 'var(--text-main)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Quote / Objective Card */}
            <div className="p-5 sm:p-6 rounded-2xl neu-card relative overflow-hidden">
              <Quote
                size={32}
                className="theme-text-accent opacity-15 absolute top-3 right-4 pointer-events-none"
              />

              <p className="font-serif-italic text-sm sm:text-base theme-text-main leading-relaxed pr-6">
                &ldquo;Detail-oriented business graduate with internship experience in market research and a track record of delivering accurate analysis under deadline pressure.&rdquo;
              </p>

              <div className="pt-3 border-t theme-border mt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <p className="font-serif-italic text-lg sm:text-xl theme-text-accent font-semibold tracking-wide">
                    Mohammad Yasin
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-wider theme-text-muted">
                    Full Stack Web Developer • Chattogram, Bangladesh
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono text-emerald-400 font-bold flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25">
                    <CheckCircle2 size={13} />
                    <span>OPEN FOR HIRE</span>
                  </span>
                  <a
                    href="#contact"
                    className="btn-theme-primary px-3.5 py-1.5 rounded-full text-[11px] font-mono inline-flex items-center gap-1.5"
                  >
                    <Mail size={12} />
                    <span>Let&apos;s Talk</span>
                  </a>
                  <a
                    href="/Resume.pdf"
                    download="Mohammad_Yasin_Resume.pdf"
                    className="btn-theme-secondary px-3.5 py-1.5 rounded-full text-[11px] font-mono inline-flex items-center gap-1.5"
                  >
                    <Download size={12} />
                    <span>Resume PDF</span>
                    <ArrowUpRight size={11} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
