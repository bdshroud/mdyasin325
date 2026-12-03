import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Calendar, Building2, Award, Languages, Target } from 'lucide-react';
import { education } from '../data/education';
import Tilt3DCard from './Tilt3DCard';

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <section
      id="education"
      className="py-16 sm:py-24 theme-surface-bg theme-text-main border-t theme-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10" ref={ref}>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 border-b theme-border pb-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest theme-text-accent font-bold mb-1">
              ACADEMIC &amp; LANGUAGES
            </p>
            <h2 className="font-billboard text-3xl xs:text-4xl sm:text-6xl theme-text-main tracking-wide">
              EDUCATION &amp; <span className="theme-text-accent">PROFILE</span>
            </h2>
          </div>
          <span className="text-xs font-mono theme-text-muted uppercase">
            NATIONAL UNIVERSITY • CHATTOGRAM, BANGLADESH
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: idx * 0.14, duration: 0.5 }}
            >
              <Tilt3DCard maxTilt={6} scale={1.02} className="h-full rounded-3xl">
                <div className="p-6 sm:p-8 rounded-3xl neu-card h-full flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 border"
                        style={{
                          backgroundColor: 'var(--accent-subtle)',
                          borderColor: 'var(--border-subtle)',
                          color: 'var(--accent)',
                        }}
                      >
                        <GraduationCap size={22} />
                      </div>
                      <div className="flex items-center gap-2 text-xs font-mono">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border theme-border theme-text-muted">
                          <Calendar size={12} className="theme-text-accent" />
                          <span>{item.date}</span>
                        </span>
                        <span
                          className="px-2.5 py-1 rounded-full text-[11px] font-bold"
                          style={{
                            backgroundColor: 'var(--accent-subtle)',
                            color: 'var(--accent)',
                          }}
                        >
                          {item.badge}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-billboard text-2xl theme-text-main tracking-wide">
                      {item.title}
                    </h3>

                    <p className="text-xs font-mono theme-text-accent font-semibold flex items-center gap-1.5">
                      <Building2 size={13} />
                      <span>{item.institution}</span>
                    </p>

                    <p className="text-sm theme-text-muted leading-relaxed">{item.detail}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-3 border-t theme-border">
                    {item.highlights.map((h, j) => (
                      <span
                        key={j}
                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border theme-border theme-text-main"
                        style={{ backgroundColor: 'var(--bg-surface)' }}
                      >
                        <Award size={12} className="theme-text-accent" />
                        <span>{h.text}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </Tilt3DCard>
            </motion.div>
          ))}

          {/* Career Objective & Languages Card from Resume */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.14, duration: 0.5 }}
          >
            <Tilt3DCard maxTilt={6} scale={1.02} className="h-full rounded-3xl">
              <div className="p-6 sm:p-8 rounded-3xl neu-card h-full flex flex-col justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 border"
                      style={{
                        backgroundColor: 'var(--accent-subtle)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Target size={22} />
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-[11px] font-mono font-bold"
                      style={{
                        backgroundColor: 'var(--accent-subtle)',
                        color: 'var(--accent)',
                      }}
                    >
                      CAREER OBJECTIVE
                    </span>
                  </div>

                  <h3 className="font-billboard text-2xl theme-text-main tracking-wide">
                    ANALYTICAL &amp; BILINGUAL PROFILE
                  </h3>

                  <p className="text-sm theme-text-muted leading-relaxed">
                    Detail-oriented business graduate with internship experience in market research and a track record of delivering accurate analysis under deadline pressure. Looking to grow into a data-driven marketing &amp; technology role.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t theme-border">
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border theme-border theme-text-main"
                    style={{ backgroundColor: 'var(--bg-surface)' }}
                  >
                    <Languages size={13} className="theme-text-accent" />
                    <span>Bangla (Native)</span>
                  </span>
                  <span
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono border theme-border theme-text-main"
                    style={{ backgroundColor: 'var(--bg-surface)' }}
                  >
                    <Languages size={13} className="theme-text-accent" />
                    <span>English (Professional)</span>
                  </span>
                </div>
              </div>
            </Tilt3DCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
