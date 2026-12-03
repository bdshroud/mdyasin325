import { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, ExternalLink, Sparkles, Star } from 'lucide-react';
import { FaGithub } from 'react-icons/fa6';
import { projects } from '../data/projects';
import Tilt3DCard from './Tilt3DCard';

const filters = [
  { key: 'all', label: 'All Projects' },
  { key: 'featured', label: 'Resume Featured' },
  { key: 'fullstack', label: 'Full Stack' },
  { key: 'frontend', label: 'Frontend' },
];

export default function Projects({ onViewDetail }) {
  const [active, setActive] = useState('all');

  const filtered =
    active === 'all'
      ? projects
      : active === 'featured'
      ? projects.filter((p) => p.featured)
      : projects.filter((p) => p.category === active);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 theme-main-bg theme-text-main border-t theme-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-b theme-border pb-5">
          <div>
            <p className="text-xs font-mono uppercase tracking-widest theme-text-accent font-bold mb-1 flex items-center gap-1.5">
              <Sparkles size={13} />
              <span>FEATURED WORK &amp; PORTFOLIO</span>
            </p>
            <h2 className="font-billboard text-3xl xs:text-4xl sm:text-6xl theme-text-main tracking-wide">
              FEATURED <span className="theme-text-accent">PROJECTS</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {filters.map((f) => {
              const isActive = active === f.key;
              return (
                <button
                  type="button"
                  key={f.key}
                  onClick={() => setActive(f.key)}
                  className={`px-4 py-2 rounded-full text-xs font-mono font-bold transition-all cursor-pointer border ${
                    isActive
                      ? 'btn-theme-primary border-transparent shadow-md'
                      : 'btn-theme-secondary'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((p, idx) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="flex"
            >
              <Tilt3DCard maxTilt={8} scale={1.02} className="w-full flex rounded-3xl">
                <div className="rounded-3xl neu-card overflow-hidden flex flex-col w-full group">
                  <div
                    className="relative aspect-video overflow-hidden cursor-pointer border-b theme-border"
                    onClick={() => onViewDetail(p.id)}
                  >
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.src = p.placeholder;
                      }}
                    />
                    {p.featured && (
                      <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-emerald-400/50 text-emerald-300 text-[10px] font-mono font-bold flex items-center gap-1 shadow-md">
                        <Star size={11} className="fill-emerald-400 text-emerald-400" />
                        <span>Resume Featured</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onViewDetail(p.id);
                        }}
                        className="btn-theme-primary px-5 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider flex items-center gap-2 cursor-pointer shadow-xl"
                      >
                        <Eye size={14} />
                        <span>View Case Study</span>
                      </button>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {p.tags.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-md border theme-border"
                            style={{
                              backgroundColor: 'var(--accent-subtle)',
                              color: 'var(--accent)',
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <h3
                        className="text-lg font-bold theme-text-main hover:theme-text-accent transition-colors cursor-pointer mb-2"
                        onClick={() => onViewDetail(p.id)}
                      >
                        {p.title}
                      </h3>

                      <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                        {p.desc}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 pt-3 border-t theme-border">
                      {p.live && (
                        <a
                          href={p.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-theme-primary px-3.5 py-2 rounded-xl text-xs font-mono inline-flex items-center gap-1.5"
                        >
                          <ExternalLink size={13} />
                          <span>Live Demo</span>
                        </a>
                      )}
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-theme-secondary px-3.5 py-2 rounded-xl text-xs font-mono inline-flex items-center gap-1.5"
                      >
                        <FaGithub size={13} />
                        <span>GitHub</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => onViewDetail(p.id)}
                        className="ml-auto text-xs font-mono theme-text-accent font-bold hover:underline cursor-pointer"
                      >
                        Details →
                      </button>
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
