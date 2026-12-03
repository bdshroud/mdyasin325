import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, FileText, Download } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ projectPage = false, onLogoClick, onOpenResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    if (projectPage) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = ['home', 'about', 'resume', 'skills', 'projects', 'education', 'contact'];
          for (let i = sections.length - 1; i >= 0; i--) {
            const sec = sections[i];
            const el = document.getElementById(sec);
            if (el && el.getBoundingClientRect().top <= 160) {
              setActiveSection(sec);
              break;
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [projectPage]);

  const scrollTo = (href) => {
    setMobileOpen(false);
    if (projectPage && onLogoClick) {
      onLogoClick();
      setTimeout(() => {
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return;
    }
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="fixed top-3 sm:top-5 left-0 right-0 z-50 px-3 sm:px-6 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full neu-card flex items-center justify-between shadow-lg gap-2">
          {/* Brand Monogram */}
          <button
            type="button"
            onClick={() => scrollTo('#home')}
            className="flex items-center gap-2.5 text-left group cursor-pointer flex-shrink-0"
          >
            <div
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden flex items-center justify-center transition-transform group-hover:scale-105 flex-shrink-0 shadow-sm border-2"
              style={{ borderColor: 'var(--accent)' }}
            >
              <img
                src="/images/me.jpg"
                alt="Mohammad Yasin"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.currentTarget.src = 'https://avatars.githubusercontent.com/u/67956315?v=4';
                }}
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-bold tracking-wider theme-text-main truncate max-w-[140px] xs:max-w-[185px] sm:max-w-none">
                Mohammad Yasin
              </p>
              <p className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase theme-text-muted truncate">
                Full Stack Web Dev
              </p>
            </div>
          </button>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 text-[11px] xl:text-xs font-mono tracking-wider uppercase flex-shrink-0">
            {navItems.map((item) => {
              const isActive = !projectPage && activeSection === item.href.slice(1);
              return (
                <button
                  type="button"
                  key={item.href}
                  onClick={() => scrollTo(item.href)}
                  className="relative py-1.5 px-2.5 rounded-full transition-all cursor-pointer font-semibold whitespace-nowrap"
                  style={{
                    color: isActive ? 'var(--accent)' : 'var(--text-muted)',
                    backgroundColor: isActive ? 'var(--accent-subtle)' : 'transparent',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Action CTAs */}
          <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => onOpenResume && onOpenResume('web')}
              className="px-3.5 py-1.5 rounded-full text-xs font-mono flex items-center gap-1.5 border theme-border hover:border-current transition-all font-bold whitespace-nowrap cursor-pointer theme-text-main"
              style={{ backgroundColor: 'var(--accent-subtle)', color: 'var(--accent)' }}
            >
              <FileText size={13} />
              <span>Resume</span>
            </button>

            <a
              href="https://github.com/bdshroud"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-full text-xs font-mono flex items-center gap-1.5 border theme-border hover:theme-border-hover transition-all font-bold whitespace-nowrap theme-text-main"
            >
              <FaGithub size={14} />
              <span>GitHub</span>
              <ArrowUpRight size={11} />
            </a>

            <a
              href="https://www.linkedin.com/in/mdyasin2632"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden xl:flex btn-theme-primary px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider cursor-pointer items-center gap-1.5 whitespace-nowrap shadow-md"
            >
              <FaLinkedinIn size={13} />
              <span>LinkedIn</span>
              <ArrowUpRight size={12} />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex lg:hidden items-center gap-1.5 flex-shrink-0">
            <button
              type="button"
              onClick={() => onOpenResume && onOpenResume('web')}
              className="sm:hidden px-2.5 py-1 rounded-full text-[11px] font-mono flex items-center gap-1 border font-bold"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--accent-subtle)',
                color: 'var(--accent)',
              }}
            >
              <FileText size={12} />
              <span>Resume</span>
            </button>

            <button
              type="button"
              className="p-2 rounded-full border theme-border cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--bg-card)',
                color: 'var(--text-main)',
              }}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
            />

            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-x-3 sm:inset-x-6 top-20 z-50 p-5 rounded-3xl border lg:hidden shadow-2xl space-y-4 max-h-[calc(100vh-100px)] overflow-y-auto"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex flex-col space-y-1">
                {navItems.map((item) => {
                  const isActive = !projectPage && activeSection === item.href.slice(1);
                  return (
                    <button
                      type="button"
                      key={item.href}
                      onClick={() => scrollTo(item.href)}
                      className="text-left py-2.5 px-3.5 rounded-xl text-xs font-mono uppercase transition-colors flex items-center justify-between cursor-pointer"
                      style={{
                        backgroundColor: isActive ? 'var(--accent-subtle)' : 'transparent',
                        color: isActive ? 'var(--accent)' : 'var(--text-main)',
                        fontWeight: isActive ? 700 : 500,
                      }}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ backgroundColor: 'var(--accent)' }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="pt-3 border-t theme-border flex flex-col gap-2.5">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenResume && onOpenResume('web');
                    }}
                    className="py-2.5 rounded-full text-center text-xs font-mono btn-theme-secondary flex items-center justify-center gap-1.5 font-bold cursor-pointer"
                  >
                    <FileText size={14} />
                    <span>View Resume</span>
                  </button>
                  <a
                    href="/Resume.pdf"
                    download="Mohammad_Yasin_Resume.pdf"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 rounded-full text-center text-xs font-mono btn-theme-secondary flex items-center justify-center gap-1.5 font-bold"
                  >
                    <Download size={14} />
                    <span>Resume PDF</span>
                  </a>
                </div>

                <a
                  href="https://github.com/bdshroud"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-full text-center text-xs font-mono btn-theme-secondary flex items-center justify-center gap-2 font-bold"
                >
                  <FaGithub size={16} />
                  <span>GitHub Profile</span>
                  <ArrowUpRight size={13} />
                </a>

                <button
                  type="button"
                  onClick={() => scrollTo('#contact')}
                  className="btn-theme-primary w-full py-3 rounded-full text-xs font-mono uppercase tracking-wider cursor-pointer"
                >
                  Let&apos;s Talk
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
