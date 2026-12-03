import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle,
  Loader,
  ArrowUpRight,
  ShieldCheck,
  Zap,
  Globe,
} from 'lucide-react';
import { FaGithub, FaWhatsapp, FaXTwitter } from 'react-icons/fa6';

const contactItems = [
  {
    icon: Mail,
    label: 'Direct Email',
    value: 'business.bdshroud@gmail.com',
    href: 'mailto:business.bdshroud@gmail.com',
  },
  {
    icon: FaWhatsapp,
    label: 'WhatsApp / Phone',
    value: '+880 1771-472632',
    href: 'https://wa.me/8801771472632',
  },
  {
    icon: Globe,
    label: 'Agency Website',
    value: 'next-gentech.co.uk',
    href: 'https://next-gentech.co.uk',
  },
  {
    icon: FaGithub,
    label: 'GitHub Architecture',
    value: 'github.com/bdshroud',
    href: 'https://github.com/bdshroud',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Bangladesh (UTC+6)',
    href: 'https://maps.google.com/?q=Bangladesh',
  },
];

const socials = [
  { icon: FaGithub, href: 'https://github.com/bdshroud', label: 'GitHub' },
  { icon: Globe, href: 'https://next-gentech.co.uk', label: 'Website' },
  { icon: FaWhatsapp, href: 'https://wa.me/8801771472632', label: 'WhatsApp' },
  { icon: FaXTwitter, href: 'https://twitter.com/bdShroud', label: 'Twitter/X' },
  { icon: Mail, href: 'mailto:business.bdshroud@gmail.com', label: 'Email' },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = (field, value) => {
    if (!value.trim()) return 'This field is required.';
    if (field === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Please enter a valid email address.';
    }
    return '';
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) {
      setErrors((errs) => ({ ...errs, [name]: validate(name, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setErrors((errs) => ({ ...errs, [name]: validate(name, value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.entries(form).forEach(([k, v]) => {
      newErrors[k] = validate(k, v);
    });
    setErrors(newErrors);
    if (Object.values(newErrors).some(Boolean)) return;

    setSending(true);
    setTimeout(() => {
      setSending(false);
      setSuccess(true);
    }, 900);
  };

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 theme-surface-bg theme-text-main border-t theme-border relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8" ref={ref}>
        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="md:col-span-5 space-y-6"
          >
            <div>
              <p className="text-xs font-mono uppercase tracking-widest theme-text-accent font-bold mb-1">
                GET IN TOUCH
              </p>
              <h2 className="font-billboard text-3xl xs:text-4xl sm:text-6xl theme-text-main tracking-wide leading-none">
                LET&apos;S WORK
                <br />
                <span className="theme-text-accent">TOGETHER</span>
              </h2>
              <p className="text-sm theme-text-muted mt-3 leading-relaxed max-w-md">
                Have a project in mind, need a Full Stack &amp; AI developer, or want to collaborate? Reach out directly via email, WhatsApp, or this form.
              </p>
            </div>

            <div className="space-y-3">
              {contactItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-center gap-3.5 p-3.5 rounded-2xl neu-card neu-card-hover transition-all group"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: 'var(--accent-subtle)',
                        color: 'var(--accent)',
                      }}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase theme-text-muted">
                        {item.label}
                      </p>
                      <p className="text-xs sm:text-sm font-bold theme-text-main truncate">
                        {item.value}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="theme-text-muted ml-auto group-hover:theme-text-accent transition-colors flex-shrink-0"
                    />
                  </a>
                );
              })}
            </div>

            <div>
              <p className="text-[11px] font-mono uppercase theme-text-muted mb-2 tracking-wider">
                PROFESSIONAL NETWORKS
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                {socials.map((soc) => {
                  const Icon = soc.icon;
                  return (
                    <a
                      key={soc.label}
                      href={soc.href}
                      target={soc.href.startsWith('http') ? '_blank' : undefined}
                      rel={soc.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="w-10 h-10 rounded-xl neu-card flex items-center justify-center theme-text-muted hover:theme-text-accent hover:scale-110 transition-all border theme-border"
                      aria-label={soc.label}
                    >
                      <Icon size={16} />
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Right: Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="md:col-span-7 neu-card rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl"
          >
            <div className="border-b theme-border pb-4 mb-6 flex items-center justify-between gap-2">
              <div>
                <h3 className="font-billboard text-xl sm:text-2xl theme-text-main">
                  DIRECT INQUIRY FORM
                </h3>
                <p className="text-xs theme-text-muted font-mono mt-0.5">
                  Fast direct response for web &amp; AI software projects
                </p>
              </div>
              <span className="text-[10px] font-mono px-3 py-1 rounded-full glass-pill font-bold theme-text-main flex items-center gap-1.5 flex-shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>ACTIVE NOW</span>
              </span>
            </div>

            {success ? (
              <div className="py-8 text-center space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30 shadow-lg">
                  <CheckCircle size={32} />
                </div>
                <div className="space-y-1">
                  <h4 className="font-billboard text-2xl sm:text-3xl theme-text-main">
                    MESSAGE READY!
                  </h4>
                  <p className="text-xs sm:text-sm theme-text-muted max-w-md mx-auto leading-relaxed">
                    Thank you, {form.name}! You can send this inquiry directly via WhatsApp or Gmail for an instant reply:
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                  <a
                    href={`https://wa.me/8801771472632?text=${encodeURIComponent(
                      `Hello Mohammad Yasin,\nName: ${form.name}\nEmail: ${form.email}\nSubject: ${form.subject}\nMessage: ${form.message}`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-bold font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all"
                  >
                    <FaWhatsapp size={16} />
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight size={13} />
                  </a>

                  <a
                    href={`mailto:business.bdshroud@gmail.com?subject=${encodeURIComponent(
                      form.subject || 'Portfolio Inquiry'
                    )}&body=${encodeURIComponent(
                      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
                    )}`}
                    className="w-full sm:w-auto px-5 py-3 rounded-xl border theme-border theme-text-main font-bold font-mono text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all"
                  >
                    <Mail size={15} />
                    <span>Open in Email</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSuccess(false);
                    setForm({ name: '', email: '', subject: '', message: '' });
                  }}
                  className="text-xs font-mono theme-text-muted hover:theme-text-accent uppercase tracking-wider cursor-pointer"
                >
                  ← Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-[11px] font-mono uppercase theme-text-muted mb-1.5 font-bold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-2xl neu-inset border theme-border text-sm focus:outline-none focus:border-current transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-main)',
                      }}
                    />
                    {errors.name && <span className="text-[11px] text-rose-400 mt-1 block">{errors.name}</span>}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-[11px] font-mono uppercase theme-text-muted mb-1.5 font-bold">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="john@email.com"
                      className="w-full px-4 py-3 rounded-2xl neu-inset border theme-border text-sm focus:outline-none focus:border-current transition-colors"
                      style={{
                        backgroundColor: 'var(--bg-surface)',
                        color: 'var(--text-main)',
                      }}
                    />
                    {errors.email && <span className="text-[11px] text-rose-400 mt-1 block">{errors.email}</span>}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-[11px] font-mono uppercase theme-text-muted mb-1.5 font-bold">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Project Inquiry / AI Solution / Hiring"
                    className="w-full px-4 py-3 rounded-2xl neu-inset border theme-border text-sm focus:outline-none focus:border-current transition-colors"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-main)',
                    }}
                  />
                  {errors.subject && <span className="text-[11px] text-rose-400 mt-1 block">{errors.subject}</span>}
                </div>

                <div>
                  <label htmlFor="message" className="block text-[11px] font-mono uppercase theme-text-muted mb-1.5 font-bold">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Tell me about your project or idea..."
                    className="w-full px-4 py-3 rounded-2xl neu-inset border theme-border text-sm focus:outline-none focus:border-current transition-colors resize-none"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-main)',
                    }}
                  />
                  {errors.message && <span className="text-[11px] text-rose-400 mt-1 block">{errors.message}</span>}
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="btn-theme-primary w-full py-3.5 rounded-2xl font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  {sending ? (
                    <>
                      <Loader size={16} className="animate-spin" />
                      <span>Preparing...</span>
                    </>
                  ) : (
                    <>
                      <Send size={15} />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-[11px] font-mono theme-text-muted text-center">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    <span>Direct &amp; Confidential</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Zap size={14} className="theme-text-accent" />
                    <span>Quick Response Worldwide</span>
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
