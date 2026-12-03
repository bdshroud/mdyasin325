import { motion } from 'framer-motion';
import {
  FileCheck2,
  Download,
  Eye,
  ExternalLink,
  CheckCircle2,
  Sparkles,
  Briefcase,
  Globe,
  Terminal,
} from 'lucide-react';
import CodePlayground from './CodePlayground';
import Tilt3DCard from './Tilt3DCard';

const highlights = [
  '5+ Years Experience, 61+ Public Repositories & Production Projects',
  'Full-Stack & AI Stack: React 18, Next.js, TypeScript, Node.js, Python',
  'Lead Developer at next-gentech.co.uk & Global Freelance Software Architect',
  'Live Production Apps: Wanderlust, DevStack, News24, Shongjog Events',
];

export default function ResumeCvSection({ onOpenResume }) {
  return (
    <section
      id="resume"
      className="py-16 sm:py-24 theme-surface-bg theme-text-main border-t theme-border relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="border-b theme-border pb-5 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-mono uppercase tracking-widest theme-text-accent font-bold mb-1.5 flex items-center gap-2">
              <Sparkles size={13} />
              <span>CAREER RESUME &amp; DEVELOPER CONSOLE</span>
            </p>
            <h2 className="font-billboard text-3xl xs:text-4xl sm:text-6xl theme-text-main tracking-wide">
              RESUME &amp; <span className="theme-text-accent">ARCHITECTURE</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono theme-text-muted">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border theme-border"
              style={{ backgroundColor: 'var(--bg-card)' }}
            >
              <Globe size={13} className="theme-text-accent" />
              <span>REMOTE &amp; GLOBAL HIRING READY</span>
            </span>
          </div>
        </motion.div>

        {/* Split Layout: Resume Card (6 cols) + Developer Console (6 cols) */}
        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: 3D Resume Dossier Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 flex"
          >
            <Tilt3DCard maxTilt={6} scale={1.01} className="w-full flex">
              <div
                className="rounded-3xl border theme-border p-6 sm:p-8 shadow-xl flex flex-col justify-between gap-6 w-full neu-card"
                style={{ backgroundColor: 'var(--bg-card)' }}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0"
                        style={{
                          backgroundColor: 'var(--accent-subtle)',
                          color: 'var(--accent)',
                        }}
                      >
                        <FileCheck2 size={24} />
                      </div>
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-widest theme-text-accent font-bold block">
                          ATS-OPTIMIZED • INTERACTIVE + PDF
                        </span>
                        <h3 className="font-billboard text-2xl sm:text-3xl theme-text-main tracking-wide leading-tight mt-0.5">
                          Executive Developer Resume
                        </h3>
                      </div>
                    </div>

                    <span className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border theme-border theme-text-muted flex-shrink-0">
                      PDF Ready
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                    Inspect my interactive developer resume online, preview the embedded PDF directly inside the browser, or download a clean copy for hiring managers and technical leads.
                  </p>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono font-semibold">
                    <Briefcase size={12} />
                    <span>Best for Full-Stack, AI Software &amp; Technical Product Roles</span>
                  </div>

                  <ul className="space-y-2.5 pt-1">
                    {highlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs theme-text-main leading-relaxed">
                        <CheckCircle2 size={14} className="theme-text-accent mt-0.5 flex-shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t theme-border flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => onOpenResume && onOpenResume('web')}
                    className="btn-theme-primary flex-1 min-w-[140px] px-4 py-3 rounded-xl text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-2 shadow-md cursor-pointer"
                  >
                    <Eye size={14} />
                    <span>View Online</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onOpenResume && onOpenResume('pdf')}
                    className="btn-theme-secondary px-3.5 py-3 rounded-xl text-xs font-mono uppercase tracking-wider font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ExternalLink size={14} />
                    <span>PDF Preview</span>
                  </button>

                  <a
                    href="/Resume.pdf"
                    download="Mohammad_Yasin_Resume.pdf"
                    className="px-4 py-3 rounded-xl text-xs font-mono uppercase tracking-wider font-bold border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-black transition-all flex items-center justify-center gap-2"
                  >
                    <Download size={14} />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>

          {/* Right: Developer Code Console */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest theme-text-accent font-bold">
                <Terminal size={14} />
                <span>DEVELOPER CONSOLE // LIVE SPEC</span>
              </div>
              <span className="text-[11px] font-mono theme-text-muted">TypeScript 5.x</span>
            </div>
            <CodePlayground />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
