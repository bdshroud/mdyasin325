import { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';

const LINE_1_FULL = 'ERROR 404: Conventional';
const LINE_2_FULL = 'developer not found.';

export default function GlitchIntroPreloader() {
  const [phase, setPhase] = useState('peeking'); // 'peeking' | 'waiting' | 'splitting' | 'hidden'
  const [typedLine1, setTypedLine1] = useState('');
  const [typedLine2, setTypedLine2] = useState('');
  const [activeCursor, setActiveCursor] = useState('line1');
  const [targetTransform, setTargetTransform] = useState({ x: 0, y: 0, scale: 1 });

  const cardRef = useRef(null);
  const splitTriggeredRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    if (phase !== 'hidden') {
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      const preventDefaultScroll = (e) => {
        e.preventDefault();
      };

      window.addEventListener('wheel', preventDefaultScroll, { passive: false });
      window.addEventListener('touchmove', preventDefaultScroll, { passive: false });

      return () => {
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        window.removeEventListener('wheel', preventDefaultScroll);
        window.removeEventListener('touchmove', preventDefaultScroll);
      };
    } else {
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }
  }, [phase]);

  const getDestination = useCallback(() => {
    if (typeof window === 'undefined') return { x: 0, y: 0, scale: 1 };
    const isMobile = window.innerWidth < 768;
    const targetId = isMobile ? 'hero-portrait-mobile' : 'hero-portrait-desktop';
    const targetEl = document.getElementById(targetId);

    if (targetEl && cardRef.current) {
      const rect = targetEl.getBoundingClientRect();
      const currentCard = cardRef.current.getBoundingClientRect();

      const deltaX = rect.left + rect.width / 2 - (currentCard.left + currentCard.width / 2);
      const deltaY = rect.top + rect.height / 2 - (currentCard.top + currentCard.height / 2);
      const scale = rect.width / Math.max(1, currentCard.width);

      return { x: deltaX, y: deltaY, scale };
    }

    return {
      x: 0,
      y: isMobile ? -window.innerHeight * 0.16 : 0,
      scale: isMobile ? 0.78 : 0.96,
    };
  }, []);

  const triggerSplit = useCallback(() => {
    if (splitTriggeredRef.current) return;
    splitTriggeredRef.current = true;

    setTypedLine1(LINE_1_FULL);
    setTypedLine2(LINE_2_FULL);
    setActiveCursor('done');

    const dest = getDestination();
    setTargetTransform(dest);
    setPhase('splitting');

    setTimeout(() => {
      setPhase('hidden');
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
    }, 1150);
  }, [getDestination]);

  useEffect(() => {
    let charIndex1 = 0;
    let charIndex2 = 0;
    let timeoutId;

    const typeLine1 = () => {
      if (splitTriggeredRef.current) return;
      if (charIndex1 < LINE_1_FULL.length) {
        charIndex1++;
        setTypedLine1(LINE_1_FULL.slice(0, charIndex1));
        timeoutId = setTimeout(typeLine1, 24);
      } else {
        setActiveCursor('line2');
        timeoutId = setTimeout(typeLine2, 90);
      }
    };

    const typeLine2 = () => {
      if (splitTriggeredRef.current) return;
      if (charIndex2 < LINE_2_FULL.length) {
        charIndex2++;
        setTypedLine2(LINE_2_FULL.slice(0, charIndex2));
        timeoutId = setTimeout(typeLine2, 26);
      } else {
        setActiveCursor('done');
        setPhase('waiting');
        timeoutId = setTimeout(() => {
          triggerSplit();
        }, 1250);
      }
    };

    timeoutId = setTimeout(typeLine1, 120);

    const handleKey = () => triggerSplit();
    window.addEventListener('keydown', handleKey, { once: true });

    return () => {
      clearTimeout(timeoutId);
      window.removeEventListener('keydown', handleKey);
    };
  }, [triggerSplit]);

  if (phase === 'hidden') return null;

  const isSplitting = phase === 'splitting';

  return (
    <div
      onClick={triggerSplit}
      className="fixed inset-0 z-[99999] pointer-events-auto select-none cursor-pointer overflow-hidden font-mono flex flex-col items-center justify-center bg-transparent"
      style={{ touchAction: 'none' }}
    >
      {/* TOP HALF SHUTTER */}
      <motion.div
        initial={{ y: 0 }}
        animate={
          isSplitting
            ? {
                y: '-105%',
                transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
              }
            : { y: 0 }
        }
        className="absolute top-0 left-0 right-0 h-1/2 bg-[#020306] border-b border-emerald-500/20 z-10 flex flex-col justify-start p-4 sm:p-7 shadow-2xl"
      >
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(132, 204, 22, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.5) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="relative flex items-center justify-between text-[10px] sm:text-xs text-stone-400 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-400 font-bold tracking-widest uppercase">
              MOHAMMAD YASIN // ARCHITECT
            </span>
          </div>
          <span className="tracking-wider text-stone-400 hidden sm:inline">
            CLICK OR TAP TO ENTER ↵
          </span>
        </div>
      </motion.div>

      {/* BOTTOM HALF SHUTTER */}
      <motion.div
        initial={{ y: 0 }}
        animate={
          isSplitting
            ? {
                y: '105%',
                transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
              }
            : { y: 0 }
        }
        className="absolute bottom-0 left-0 right-0 h-1/2 bg-[#020306] border-t border-emerald-500/20 z-10 flex flex-col justify-end p-4 sm:p-7 shadow-2xl"
      >
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(132, 204, 22, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(6, 182, 212, 0.5) 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="relative flex items-center justify-between text-[10px] sm:text-xs text-stone-400 font-mono">
          <span className="text-stone-400 hidden sm:inline">Full Stack &amp; AI Software Engineering</span>
          <div className="flex items-center gap-2 mx-auto sm:mx-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-emerald-400 font-bold uppercase tracking-widest">
              3D RESUME PORTAL READY
            </span>
          </div>
        </div>
      </motion.div>

      {/* CENTER STAGE */}
      <div className="relative z-30 flex flex-col items-center justify-center px-4 w-full max-w-3xl pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={
            isSplitting
              ? {
                  opacity: 0,
                  y: -45,
                  scale: 0.92,
                  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                }
              : { opacity: 1, y: 0, scale: 1 }
          }
          className="text-center mb-4 sm:mb-6 max-w-2xl px-2"
        >
          <h1
            className="text-2xl xs:text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-wider text-white font-mono"
            style={{
              letterSpacing: '0.03em',
              textShadow: '0 0 35px rgba(255, 255, 255, 0.45), 0 4px 15px rgba(0,0,0,1)',
            }}
          >
            <span>{typedLine1}</span>
            {activeCursor === 'line1' && (
              <span className="inline-block w-2.5 sm:w-4 h-6 sm:h-12 bg-white ml-2 animate-pulse align-middle" />
            )}
          </h1>

          {typedLine2 && (
            <p
              className="text-base xs:text-lg sm:text-2xl md:text-3xl font-extrabold tracking-wide text-emerald-400 font-mono mt-1.5"
              style={{
                textShadow: '0 0 25px rgba(16, 185, 129, 0.6)',
              }}
            >
              <span>{typedLine2}</span>
              {(activeCursor === 'line2' || activeCursor === 'done') && (
                <span className="inline-block w-2 sm:w-3.5 h-5 sm:h-8 bg-emerald-400 ml-2 animate-pulse align-middle" />
              )}
            </p>
          )}
        </motion.div>

        <motion.div
          ref={cardRef}
          initial={{ scale: 0.94, opacity: 0 }}
          animate={
            isSplitting
              ? {
                  x: targetTransform.x,
                  y: targetTransform.y,
                  scale: targetTransform.scale,
                  opacity: [1, 1, 0.8, 0],
                  transition: {
                    duration: 1.12,
                    ease: [0.22, 1, 0.36, 1],
                    opacity: { times: [0, 0.78, 0.94, 1], duration: 1.12 },
                  },
                }
              : {
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                  transition: { duration: 0.45, ease: 'easeOut' },
                }
          }
          className="relative w-[180px] xs:w-[210px] sm:w-[260px] md:w-[290px] aspect-[3/4] rounded-2xl sm:rounded-[28px] overflow-hidden flex items-end justify-center pointer-events-auto cursor-pointer"
          style={{
            border: '1.5px solid rgba(132, 204, 22, 0.55)',
            backgroundColor: '#0c0f17',
            boxShadow:
              '0 0 50px rgba(132, 204, 22, 0.38), 0 25px 60px rgba(0, 0, 0, 0.95)',
            willChange: 'transform, opacity',
          }}
        >
          <img
            src="/images/me.jpg"
            alt="Mohammad Yasin"
            className="w-full h-full object-cover object-top"
            onError={(e) => {
              e.currentTarget.src = 'https://avatars.githubusercontent.com/u/67956315?v=4';
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'linear-gradient(to top, rgba(2,3,6,0.9) 0%, rgba(2,3,6,0.15) 45%, transparent 100%)',
            }}
          />
          <div
            className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between p-2 sm:p-2.5 rounded-xl backdrop-blur-md border z-10"
            style={{
              backgroundColor: 'rgba(10, 10, 14, 0.9)',
              borderColor: 'rgba(255, 255, 255, 0.14)',
            }}
          >
            <span className="text-[10px] sm:text-[11px] font-mono text-white font-bold tracking-wider truncate">
              Mohammad Yasin
            </span>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[9px] sm:text-[10px] font-mono uppercase text-lime-400 font-bold">
                AI &amp; Full Stack
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
