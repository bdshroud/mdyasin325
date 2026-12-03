import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  Printer,
  Eye,
  FileCode2,
  ExternalLink,
  Mail,
  Phone,
  Globe,
  MapPin,
} from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { SiLeetcode } from 'react-icons/si';

const featuredResumeProjects = [
  {
    title: '1. EquipLoop – Commercial Equipment Rental Marketplace',
    live: 'https://equiploop-client.vercel.app/',
    github: 'https://github.com/bdshroud/equiploop-client',
    bullets: [
      { label: 'Search & Booking', text: 'Machinery filters, conflict checks, and Stripe Checkout.' },
      { label: 'Dashboards', text: 'Role-based Customer, Owner, and Admin panels with Recharts analytics.' },
      { label: 'Auth & Automation', text: 'Better Auth (JWT/OAuth), auto-completing rentals, and email alerts.' },
    ],
  },
  {
    title: '2. Shongjog Events – Grassroots Social Mobilization & Volunteer Platform',
    live: 'https://shongjog-events-client.vercel.app/',
    github: 'https://github.com/bdshroud/shongjog-events-client',
    bullets: [
      { label: 'Local Discovery', text: 'Filter drives by category, district, and thana across 25+ areas.' },
      { label: 'Duplicate-Proof Registration', text: 'One-click volunteer signup enforced by compound database indexing.' },
      { label: 'Organizer Hub', text: 'Launch drives with live countdowns and real-time rosters.' },
    ],
  },
  {
    title: '3. Bazar Dor – Real-Time Commodity Market Price Tracker',
    live: 'https://bazardorbdaily.vercel.app/',
    github: 'https://github.com/bdshroud/bazardorbdaily',
    bullets: [
      { label: 'Live Ticker', text: 'Real-time scrolling price updates for daily staples.' },
      { label: 'Trend Analytics', text: 'Highlights daily top price hikes and drops with percentage changes.' },
      { label: 'Market Navigation', text: 'Filter and compare unit prices across 8 food categories.' },
    ],
  },
];

export default function ResumeViewerModal({ isOpen, mode = 'web', onModeChange, onClose }) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-sm p-3 sm:p-6 flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[90vh] rounded-3xl border theme-border overflow-hidden shadow-2xl flex flex-col"
            style={{ backgroundColor: 'var(--bg-card)' }}
          >
            {/* Toolbar */}
            <div className="px-4 sm:px-6 py-3.5 border-b theme-border flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-widest theme-text-accent font-bold">
                  1-PAGE ATS RESUME
                </p>
                <h3 className="font-billboard text-xl sm:text-2xl theme-text-main truncate">
                  MOHAMMAD YASIN — RESUME
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center rounded-full border theme-border p-0.5 text-xs font-mono">
                  <button
                    type="button"
                    onClick={() => onModeChange('web')}
                    className={`px-3 py-1 rounded-full font-bold transition-all flex items-center gap-1 cursor-pointer ${
                      mode === 'web' ? 'btn-theme-primary' : 'theme-text-muted hover:theme-text-main'
                    }`}
                  >
                    <Eye size={12} />
                    <span>Web View</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onModeChange('pdf')}
                    className={`px-3 py-1 rounded-full font-bold transition-all flex items-center gap-1 cursor-pointer ${
                      mode === 'pdf' ? 'btn-theme-primary' : 'theme-text-muted hover:theme-text-main'
                    }`}
                  >
                    <FileCode2 size={12} />
                    <span>PDF View</span>
                  </button>
                </div>

                {mode === 'web' && (
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border theme-border text-xs font-mono font-bold theme-text-main hover:theme-border-hover cursor-pointer"
                  >
                    <Printer size={13} />
                    <span>Print</span>
                  </button>
                )}

                <a
                  href="/Resume.pdf"
                  download="Mohammad_Yasin_Resume.pdf"
                  className="btn-theme-primary px-3.5 py-1.5 rounded-full text-xs font-mono font-bold flex items-center gap-1.5"
                >
                  <Download size={13} />
                  <span>Download PDF</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume viewer"
                  className="p-2 rounded-full border theme-border theme-text-muted hover:theme-text-main cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto bg-slate-950/60 p-3 sm:p-6">
              {mode === 'pdf' ? (
                <div className="w-full h-full min-h-[70vh] flex flex-col gap-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-400 px-1">
                    <span>Mohammad_Yasin_Resume.pdf</span>
                    <a
                      href="/Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-400 hover:underline"
                    >
                      <span>Open PDF in New Tab</span>
                      <ExternalLink size={12} />
                    </a>
                  </div>
                  <div className="flex-1 rounded-2xl overflow-hidden border border-white/10 bg-slate-900">
                    <iframe
                      src="/Resume.pdf#view=FitH"
                      title="Mohammad Yasin Resume PDF"
                      className="w-full h-full min-h-[66vh] border-0"
                    />
                  </div>
                </div>
              ) : (
                <article className="max-w-4xl mx-auto bg-white text-slate-900 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
                  {/* Centered Classic Executive Header matching Uploaded PDF */}
                  <div className="px-6 sm:px-10 pt-8 pb-5 border-b border-slate-300 bg-white text-center space-y-1.5">
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-slate-900 uppercase">
                      MOHAMMAD YASIN
                    </h1>
                    <p className="text-sm sm:text-base font-semibold text-slate-800">
                      Full Stack Web Developer
                    </p>
                    <p className="text-xs text-slate-700 flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
                      <span className="inline-flex items-center gap-1">
                        <MapPin size={12} className="text-slate-500" />
                        Chattogram, Bangladesh
                      </span>
                      <span>|</span>
                      <a href="tel:01771472632" className="inline-flex items-center gap-1 hover:underline">
                        <Phone size={12} className="text-slate-500" />
                        01771472632
                      </a>
                      <span>|</span>
                      <a
                        href="mailto:business.bdshroud@gmail.com"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        <Mail size={12} className="text-slate-500" />
                        business.bdshroud@gmail.com
                      </a>
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-semibold text-blue-700 pt-1">
                      <a
                        href="https://www.linkedin.com/in/mdyasin2632"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline hover:text-blue-900"
                      >
                        <FaLinkedinIn size={11} />
                        <span>LinkedIn</span>
                      </a>
                      <span className="text-slate-400">|</span>
                      <a
                        href="https://github.com/bdshroud"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline hover:text-blue-900"
                      >
                        <FaGithub size={11} />
                        <span>GitHub</span>
                      </a>
                      <span className="text-slate-400">|</span>
                      <a
                        href="https://portfolio-wheat-chi-mtpyo0guz9.vercel.app/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline hover:text-blue-900"
                      >
                        <Globe size={11} />
                        <span>Portfolio</span>
                      </a>
                      <span className="text-slate-400">|</span>
                      <a
                        href="https://leetcode.com/u/mdyasin325/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 underline hover:text-blue-900"
                      >
                        <SiLeetcode size={11} />
                        <span>LeetCode</span>
                      </a>
                    </div>
                  </div>

                  {/* Body matching exact sections of uploaded PDF */}
                  <div className="px-6 sm:px-10 py-6 space-y-5 text-xs sm:text-[13px] leading-relaxed">
                    {/* Career Objective */}
                    <section>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
                        CAREER OBJECTIVE
                      </h2>
                      <p className="text-slate-800">
                        Detail-oriented business graduate with internship experience in market research and a track record of delivering accurate analysis under deadline pressure. Looking to grow into a data-driven marketing role.
                      </p>
                    </section>

                    {/* Skills */}
                    <section>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
                        SKILLS
                      </h2>
                      <div className="space-y-1 text-slate-800">
                        <p>
                          <strong>Frontend Development:</strong> React.js, Next.js, Tailwind CSS, Context API, Vue.js
                        </p>
                        <p>
                          <strong>Backend &amp; Databases:</strong> Node.js, Express.js, MongoDB, Mongoose, RESTful APIs, JWT, Better-Auth, PHP.
                        </p>
                        <p>
                          <strong>Tools &amp; Deployment:</strong> Git, GitHub, Vercel, Render, Chrome DevTools, VS Code.
                        </p>
                      </div>
                    </section>

                    {/* Featured Projects */}
                    <section>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2.5">
                        FEATURED PROJECTS
                      </h2>
                      <div className="space-y-4">
                        {featuredResumeProjects.map((proj) => (
                          <div key={proj.title}>
                            <h3 className="font-bold text-slate-900 text-sm">{proj.title}</h3>
                            <div className="flex items-center gap-2 text-xs text-blue-700 font-semibold mb-1">
                              <a
                                href={proj.live}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline hover:text-blue-900"
                              >
                                Live Demo
                              </a>
                              <span className="text-slate-400">|</span>
                              <a
                                href={proj.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline hover:text-blue-900"
                              >
                                GitHub
                              </a>
                            </div>
                            <ul className="list-disc pl-6 space-y-1 text-slate-800">
                              {proj.bullets.map((b) => (
                                <li key={b.label}>
                                  <strong>{b.label}:</strong> {b.text}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Education */}
                    <section>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
                        EDUCATION
                      </h2>
                      <div>
                        <p className="font-bold text-slate-900">
                          BBS Pass in Business Studies{' '}
                          <span className="italic font-normal text-slate-700 ml-1">2015 – 2017</span>
                        </p>
                        <p className="text-slate-800">National University, Chattogram, Bangladesh</p>
                      </div>
                    </section>

                    {/* Languages */}
                    <section>
                      <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900 border-b border-slate-900 pb-1 mb-2">
                        LANGUAGES
                      </h2>
                      <p className="text-slate-800">
                        Bangla (Native) <span className="mx-2 text-slate-400">|</span> English (Professional)
                      </p>
                    </section>
                  </div>
                </article>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
