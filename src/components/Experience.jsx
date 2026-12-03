import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Briefcase, Calendar, Globe, CheckCircle2 } from 'lucide-react';
import { experience } from '../data/experience';
import Tilt3DCard from './Tilt3DCard';

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section
      id="experience"
      className="py-16 sm:py-24 theme-main-bg theme-text-main border-t theme-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 border-b theme-border pb-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest theme-text-accent font-bold mb-1">
              CAREER TIMELINE
            </p>
            <h2 className="font-billboard text-3xl xs:text-4xl sm:text-6xl theme-text-main tracking-wide">
              WORK <span className="theme-text-accent">EXPERIENCE</span>
            </h2>
          </div>
          <span className="text-xs font-mono theme-text-muted uppercase">
            PROVEN TRACK RECORD IN AI &amp; FULL STACK
          </span>
        </div>

        {/* Timeline Stack */}
        <div className="space-y-6 relative">
          <div
            className="hidden lg:block absolute left-[27px] top-6 bottom-6 w-px pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, var(--accent), transparent)',
            }}
          />

          {experience.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 26 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.14, duration: 0.5 }}
            >
              <Tilt3DCard maxTilt={4} scale={1.01} className="rounded-3xl">
                <div className="relative flex flex-col lg:flex-row items-start gap-6 p-6 sm:p-8 rounded-3xl neu-card">
                  {/* Left Node */}
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 border relative"
                    style={{
                      backgroundColor: 'var(--accent-subtle)',
                      borderColor: 'var(--border-hover)',
                      color: 'var(--accent)',
                    }}
                  >
                    <Briefcase size={24} />
                    {item.pulse && (
                      <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 animate-ping" />
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b theme-border pb-3">
                      <div>
                        <h3 className="font-billboard text-2xl sm:text-3xl theme-text-main tracking-wide">
                          {item.title}
                        </h3>
                        <p className="text-sm font-semibold theme-text-accent font-mono mt-0.5 flex items-center gap-1.5">
                          <Globe size={14} />
                          <span>{item.company}</span>
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
                        <span className="flex items-center gap-1.5 px-3 py-1 rounded-full border theme-border theme-text-muted">
                          <Calendar size={13} className="theme-text-accent" />
                          <span>{item.date}</span>
                        </span>
                        <span
                          className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${
                            item.pulse
                              ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/35'
                              : 'border theme-border theme-text-accent'
                          }`}
                        >
                          {item.badge}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm theme-text-muted leading-relaxed">{item.detail}</p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {item.highlights.map((h, j) => (
                        <span
                          key={j}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border theme-border theme-text-main"
                          style={{ backgroundColor: 'var(--bg-surface)' }}
                        >
                          <CheckCircle2 size={13} className="theme-text-accent" />
                          <span>{h.text}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
