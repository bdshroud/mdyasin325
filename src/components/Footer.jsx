import { motion } from 'framer-motion';
import { ArrowUp, Mail, Phone, MapPin, Globe, FileText } from 'lucide-react';
import { FaGithub, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';

const socials = [
  { icon: FaGithub, href: 'https://github.com/bdshroud', label: 'GitHub' },
  { icon: Globe, href: 'https://next-gentech.co.uk', label: 'Website' },
  { icon: FaWhatsapp, href: 'https://wa.me/8801771472632', label: 'WhatsApp' },
  { icon: FaXTwitter, href: 'https://twitter.com/bdShroud', label: 'Twitter/X' },
  { icon: Mail, href: 'mailto:business.bdshroud@gmail.com', label: 'Email' },
];

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Resume', href: '#resume' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer({ onOpenResume }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="theme-main-bg theme-text-muted border-t theme-border pt-12 sm:pt-16 pb-20 sm:pb-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="max-w-7xl mx-auto px-4 sm:px-8"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b theme-border">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2"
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
              <span className="font-billboard text-2xl theme-text-main tracking-wide">
                MOHAMMAD YASIN
              </span>
            </div>
            <p className="text-xs sm:text-sm theme-text-muted max-w-md leading-relaxed">
              Building professional Full Stack &amp; AI software solutions — clean architecture, interactive 3D web interfaces, and real-world digital products.
            </p>
            <div className="flex items-center gap-2 text-xs font-mono">
              <MapPin size={14} className="theme-text-accent" />
              <span className="font-semibold theme-text-main">Bangladesh • Remote Worldwide</span>
            </div>
          </div>

          {/* Direct Reach */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest theme-text-main font-bold">
              DIRECT REACH
            </p>
            <div className="space-y-2 text-xs font-mono">
              <a
                href="mailto:business.bdshroud@gmail.com"
                className="flex items-center gap-2 hover:theme-text-main transition-colors"
              >
                <Mail size={13} className="theme-text-accent" />
                <span className="truncate">business.bdshroud@gmail.com</span>
              </a>
              <a
                href="https://wa.me/8801771472632"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:theme-text-main transition-colors"
              >
                <Phone size={13} className="theme-text-accent" />
                <span>+880 1771-472632</span>
              </a>
              <a
                href="https://github.com/bdshroud"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:theme-text-main transition-colors"
              >
                <FaGithub size={13} className="theme-text-accent" />
                <span>github.com/bdshroud</span>
              </a>
              <a
                href="https://next-gentech.co.uk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 hover:theme-text-main transition-colors"
              >
                <Globe size={13} className="theme-text-accent" />
                <span>next-gentech.co.uk</span>
              </a>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest theme-text-main font-bold">
              NAVIGATION
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              {quickLinks.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="hover:theme-text-accent transition-colors"
                >
                  {item.label}
                </a>
              ))}
              {onOpenResume && (
                <button
                  type="button"
                  onClick={() => onOpenResume('web')}
                  className="col-span-2 pt-2 border-t theme-border theme-text-accent font-bold flex items-center gap-1.5 text-left cursor-pointer hover:underline"
                >
                  <FileText size={13} />
                  <span>Open Interactive Resume ↗</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <p className="theme-text-muted">
            © {new Date().getFullYear()} Mohammad Yasin. Designed &amp; Built in Bangladesh.
          </p>

          <div className="flex items-center gap-2">
            {socials.map((soc) => {
              const Icon = soc.icon;
              return (
                <a
                  key={soc.label}
                  href={soc.href}
                  target={soc.href.startsWith('http') ? '_blank' : undefined}
                  rel={soc.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="w-8 h-8 rounded-full border theme-border hover:theme-border-hover flex items-center justify-center theme-text-muted hover:theme-text-accent transition-all"
                  style={{ backgroundColor: 'var(--bg-card)' }}
                  aria-label={soc.label}
                >
                  <Icon size={13} />
                </a>
              );
            })}

            <button
              type="button"
              onClick={scrollToTop}
              className="ml-3 w-8 h-8 rounded-full flex items-center justify-center transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--btn-primary-text)',
              }}
              aria-label="Back to top"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}
