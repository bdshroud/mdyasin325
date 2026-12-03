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
import { FaGithub, FaXTwitter } from 'react-icons/fa6';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { projects } from '../data/projects';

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
            {/* Modal Toolbar */}
            <div className="px-4 sm:px-6 py-3.5 border-b theme-border flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-[10px] font-mono uppercase tracking-widest theme-text-accent font-bold">
                  ATS-READY • EXECUTIVE RESUME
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
                  {/* Resume Header */}
                  <div className="px-6 sm:px-10 pt-8 pb-6 border-b-2 border-teal-700 bg-white">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                      <div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                          MOHAMMAD YASIN
                        </h1>
                        <p className="text-sm sm:text-base font-bold mt-1 text-teal-700">
                          Full Stack &amp; AI Software Developer
                        </p>
                        <p className="text-xs mt-1.5 flex items-center gap-1.5 text-slate-600">
                          <MapPin size={12} />
                          <span>Bangladesh (UTC+6) • Available for Global Remote &amp; Contract Roles</span>
                        </p>
                      </div>

                      <div className="text-xs space-y-1 md:text-right text-slate-700">
                        <div className="flex md:justify-end items-center gap-1.5">
                          <Mail size={12} className="text-teal-600" />
                          <a href="mailto:business.bdshroud@gmail.com" className="hover:underline font-medium">
                            business.bdshroud@gmail.com
                          </a>
                        </div>
                        <div className="flex md:justify-end items-center gap-1.5">
                          <Phone size={12} className="text-teal-600" />
                          <span>+880 1771-472632</span>
                        </div>
                        <div className="flex md:justify-end items-center gap-1.5">
                          <Globe size={12} className="text-teal-600" />
                          <a
                            href="https://next-gentech.co.uk"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline font-medium"
                          >
                            next-gentech.co.uk
                          </a>
                        </div>
                        <div className="flex md:justify-end items-center gap-3 pt-0.5">
                          <a
                            href="https://github.com/bdshroud"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            <FaGithub size={12} />
                            <span>github.com/bdshroud</span>
                          </a>
                          <a
                            href="https://twitter.com/bdShroud"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 hover:underline"
                          >
                            <FaXTwitter size={12} />
                            <span>@bdShroud</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Resume Body */}
                  <div className="px-6 sm:px-10 py-7 space-y-6 text-xs sm:text-[13px] leading-relaxed">
                    {/* Summary */}
                    <section>
                      <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-teal-700 border-b border-slate-200 pb-1 mb-2.5">
                        Professional Summary
                      </h2>
                      <p className="text-slate-700">
                        Full Stack &amp; AI Software Developer with 5+ years of experience delivering 61+ public repositories, modern React/Next.js web applications, scalable Node.js &amp; Express APIs, and custom AI-powered software solutions for global clients via next-gentech.co.uk.
                      </p>
                    </section>

                    {/* Core Technical Skills */}
                    <section>
                      <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-teal-700 border-b border-slate-200 pb-1 mb-2.5">
                        Technical Skills
                      </h2>
                      <div className="grid sm:grid-cols-2 gap-2 text-slate-700">
                        <p>
                          <strong>Frontend &amp; 3D UI:</strong> React 18, Next.js, TypeScript, JavaScript (ES6+), Tailwind CSS, HTML5, CSS3, Three.js, Framer Motion
                        </p>
                        <p>
                          <strong>Backend &amp; Databases:</strong> Node.js, Express.js, Python, MongoDB, PostgreSQL, Firebase, REST APIs, BetterAuth
                        </p>
                        <p>
                          <strong>AI &amp; Engineering Tools:</strong> Custom AI Integrations, Git &amp; GitHub, Docker, Vite, Figma, VS Code, CI/CD
                        </p>
                        <p>
                          <strong>Core Strengths:</strong> Clean Architecture, System Design, Performance Optimization, Client Communication
                        </p>
                      </div>
                    </section>

                    {/* Experience */}
                    <section>
                      <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-teal-700 border-b border-slate-200 pb-1 mb-2.5">
                        Work Experience
                      </h2>
                      <div className="space-y-4">
                        {experience.map((exp, idx) => (
                          <div key={idx}>
                            <div className="flex flex-wrap justify-between items-baseline gap-2">
                              <h3 className="font-bold text-slate-900 text-sm">
                                {exp.title} — <span className="text-teal-700">{exp.company}</span>
                              </h3>
                              <span className="font-mono text-[11px] text-slate-500">{exp.date}</span>
                            </div>
                            <p className="text-slate-700 mt-1">{exp.detail}</p>
                            <div className="flex flex-wrap gap-1.5 mt-1.5">
                              {exp.highlights.map((h, i) => (
                                <span
                                  key={i}
                                  className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-[11px] font-medium"
                                >
                                  {h.text}
                                </span>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Featured Projects */}
                    <section>
                      <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-teal-700 border-b border-slate-200 pb-1 mb-2.5">
                        Selected Production Projects
                      </h2>
                      <div className="grid sm:grid-cols-2 gap-3">
                        {projects.slice(0, 4).map((p) => (
                          <div key={p.id} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                            <div className="flex items-center justify-between gap-2">
                              <h3 className="font-bold text-slate-900">{p.title}</h3>
                              {p.live && (
                                <a
                                  href={p.live}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[11px] text-teal-700 font-semibold hover:underline"
                                >
                                  Live ↗
                                </a>
                              )}
                            </div>
                            <p className="text-[11px] text-slate-600 mt-1">{p.desc}</p>
                            <p className="text-[10px] font-mono text-slate-500 mt-1.5">
                              {p.tags.join(' • ')}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>

                    {/* Education */}
                    <section>
                      <h2 className="text-xs font-mono font-bold uppercase tracking-widest text-teal-700 border-b border-slate-200 pb-1 mb-2.5">
                        Education
                      </h2>
                      <div className="space-y-3">
                        {education.map((edu, idx) => (
                          <div key={idx} className="flex flex-wrap justify-between items-baseline gap-2">
                            <div>
                              <h3 className="font-bold text-slate-900">{edu.title}</h3>
                              <p className="text-slate-600 text-xs">{edu.institution}</p>
                            </div>
                            <span className="font-mono text-[11px] text-slate-500">{edu.date}</span>
                          </div>
                        ))}
                      </div>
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
