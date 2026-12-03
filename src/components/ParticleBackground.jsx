import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

const THEME_PARTICLES = {
  'neon-growth': ['#84cc16', '#10b981', '#06b6d4', '#a3e635'],
  'aurora-velvet': ['#8b5cf6', '#06b6d4', '#3b82f6', '#a78bfa', '#67e8f9'],
  'crimson-bold': ['#ef4444', '#f97316', '#fb7185', '#f87171'],
  'mono-studio': ['#f43f5e', '#38bdf8', '#e4e4e7', '#ffffff'],
  'editorial-ivory': ['#ef4444', '#6366f1', '#ec4899'],
};

export default function ParticleBackground() {
  const canvasRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = THEME_PARTICLES[theme] || THEME_PARTICLES['neon-growth'];
    let animFrameId = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35 - 0.15,
      size: Math.random() * 2 + 0.6,
      opacity: Math.random() * 0.55 + 0.15,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 0,
      maxLife: Math.random() * 300 + 200,
    });

    const count = window.innerWidth < 768 ? 36 : 72;
    const particles = Array.from({ length: count }, createParticle);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        const lifeRatio = p.life / p.maxLife;
        const alpha =
          lifeRatio < 0.1
            ? lifeRatio * 10 * p.opacity
            : lifeRatio > 0.8
            ? (1 - lifeRatio) * 5 * p.opacity
            : p.opacity;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = alpha;
        ctx.shadowBlur = 8;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1;

        if (p.life >= p.maxLife || p.x < 0 || p.x > canvas.width || p.y < 0 || p.y > canvas.height) {
          particles[i] = createParticle();
        }
      }

      animFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.55 }}
    />
  );
}
