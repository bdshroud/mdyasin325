import React, { useRef, useState, useEffect, useCallback, useMemo } from 'react';

export default function TechStack3DGlobe({ items, activeCategory = 'ALL', inView = true }) {
  const containerRef = useRef(null);
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedTech, setSelectedTech] = useState(null);

  const baseCoords = useMemo(() => {
    const N = items.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return items.map((_, i) => {
      const y = 1 - (i / Math.max(1, N - 1)) * 2;
      const radius = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * radius,
        y,
        z: Math.sin(theta) * radius,
      };
    });
  }, [items]);

  const rotRef = useRef({ x: 0.15, y: 0.35 });
  const velRef = useRef({ x: 0, y: 0.0038 });
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });
  const hoveredRef = useRef(false);
  const [isMobile, setIsMobile] = useState(false);
  const [projected, setProjected] = useState([]);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(
        window.innerWidth < 768 ||
          /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)
      );
    };
    checkMobile();
    window.addEventListener('resize', checkMobile, { passive: true });
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (!inView) return;

    let rafId;
    const count = items.length;
    const goldenCoords = baseCoords;

    const animate = () => {
      const rot = rotRef.current;
      const vel = velRef.current;

      if (!isDraggingRef.current) {
        if (!hoveredRef.current) {
          rot.y += vel.y;
          rot.x += vel.x;
          vel.x *= 0.94;
          vel.y = vel.y * 0.95 + 0.0038 * 0.05;
        } else {
          rot.y += 0.0007;
        }
      }

      const width = containerRef.current?.clientWidth || (isMobile ? 340 : 680);
      const radius = isMobile ? Math.min(width * 0.4, 165) : Math.min(width * 0.36, 235);
      const cameraDist = isMobile ? 480 : 640;

      const cosY = Math.cos(rot.y);
      const sinY = Math.sin(rot.y);
      const cosX = Math.cos(rot.x);
      const sinX = Math.sin(rot.x);

      const nextProjected = new Array(count);

      for (let i = 0; i < count; i++) {
        const base = goldenCoords[i];
        const x1 = base.x * cosY + base.z * sinY;
        const z1 = -base.x * sinY + base.z * cosY;
        const y1 = base.y;

        const y2 = y1 * cosX - z1 * sinX;
        const z2 = y1 * sinX + z1 * cosX;
        const x2 = x1;

        const worldX = x2 * radius;
        const worldY = y2 * radius;
        const worldZ = z2 * radius;

        const k = cameraDist / (cameraDist - worldZ);
        const screenX = worldX * k;
        const screenY = worldY * k;

        const depthNorm = (worldZ + radius) / (2 * radius);
        const scale = Math.max(0.68, k * (0.76 + 0.38 * depthNorm));
        const opacity = Math.min(1, Math.max(0.26, 0.24 + 0.76 * depthNorm));
        const zIndex = Math.round(depthNorm * 100);

        nextProjected[i] = {
          x: screenX,
          y: screenY,
          scale,
          opacity,
          zIndex,
          isFront: worldZ > -radius * 0.2,
        };
      }

      setProjected(nextProjected);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [inView, items.length, baseCoords, isMobile]);

  const handlePointerDown = useCallback((clientX, clientY) => {
    isDraggingRef.current = true;
    lastPointerRef.current = { x: clientX, y: clientY };
    velRef.current = { x: 0, y: 0 };
  }, []);

  const handlePointerMove = useCallback((clientX, clientY) => {
    if (!isDraggingRef.current) return;
    const dx = clientX - lastPointerRef.current.x;
    const dy = clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: clientX, y: clientY };

    const sensitivity = 0.0065;
    rotRef.current.y += dx * sensitivity;
    rotRef.current.x -= dy * sensitivity;
    velRef.current.y = dx * sensitivity * 0.5;
    velRef.current.x = -dy * sensitivity * 0.5;
  }, []);

  const handlePointerUp = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  return (
    <div className="relative w-full flex flex-col items-center select-none">
      <div
        ref={containerRef}
        onMouseDown={(e) => handlePointerDown(e.clientX, e.clientY)}
        onMouseMove={(e) => handlePointerMove(e.clientX, e.clientY)}
        onMouseUp={handlePointerUp}
        onMouseLeave={handlePointerUp}
        onTouchStart={(e) => {
          if (e.touches.length === 1) {
            handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchMove={(e) => {
          if (e.touches.length === 1 && isDraggingRef.current) {
            handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        onTouchEnd={handlePointerUp}
        className="relative w-full max-w-[820px] h-[440px] sm:h-[540px] md:h-[580px] flex items-center justify-center cursor-grab active:cursor-grabbing overflow-visible touch-none"
        style={{ perspective: '1000px' }}
      >
        {/* Orbital Wireframe Rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
          <div className="w-[300px] sm:w-[460px] md:w-[540px] h-[300px] sm:h-[460px] md:h-[540px] rounded-full border border-emerald-500/15 animate-[spin_40s_linear_infinite]" />
          <div
            className="absolute w-[250px] sm:w-[400px] md:w-[470px] h-[250px] sm:h-[400px] md:h-[470px] rounded-full border border-cyan-400/20"
            style={{ transform: 'rotateX(68deg) rotateY(15deg)' }}
          />
          <div className="absolute w-[180px] sm:w-[250px] h-[180px] sm:h-[250px] rounded-full bg-emerald-500/10 blur-[70px] pointer-events-none" />
        </div>

        {projected.length === items.length &&
          items.map((tech, index) => {
            const pos = projected[index];
            if (!pos) return null;

            const isHovered = hoveredId === tech.id;
            const isCategoryActive =
              activeCategory === 'ALL' ||
              tech.category === activeCategory ||
              tech.secondaryCategory === activeCategory;
            const Icon = tech.icon;

            const finalScale = isHovered ? pos.scale * 1.32 : pos.scale;
            const finalOpacity = !isCategoryActive ? 0.14 : isHovered ? 1 : pos.opacity;

            return (
              <div
                key={`globe-${tech.id}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedTech(tech);
                }}
                onMouseEnter={() => {
                  setHoveredId(tech.id);
                  hoveredRef.current = true;
                }}
                onMouseLeave={() => {
                  setHoveredId(null);
                  hoveredRef.current = false;
                }}
                className="absolute flex items-center justify-center cursor-pointer transition-shadow duration-150"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate3d(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px), 0px) scale(${finalScale})`,
                  zIndex: isHovered ? 999 : pos.zIndex,
                  opacity: finalOpacity,
                  willChange: 'transform, opacity',
                  pointerEvents: isCategoryActive ? 'auto' : 'none',
                }}
              >
                <div
                  className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border backdrop-blur-md transition-all duration-200 select-none ${
                    isHovered ? 'bg-[#151928]/95 scale-105' : 'bg-[#0c0e18]/85 hover:bg-[#121524]/90'
                  }`}
                  style={{
                    borderColor: isHovered
                      ? tech.color
                      : isCategoryActive && pos.isFront
                      ? 'rgba(255, 255, 255, 0.18)'
                      : 'rgba(255, 255, 255, 0.08)',
                    boxShadow: isHovered
                      ? `0 0 24px ${tech.color}65, 0 8px 18px rgba(0,0,0,0.7)`
                      : pos.isFront
                      ? `0 4px 12px rgba(0,0,0,0.5), 0 0 12px ${tech.color}25`
                      : '0 2px 6px rgba(0,0,0,0.4)',
                  }}
                >
                  <div
                    className="flex items-center justify-center flex-shrink-0"
                    style={{
                      filter: isHovered
                        ? `drop-shadow(0 0 8px ${tech.color})`
                        : `drop-shadow(0 0 3px ${tech.color}80)`,
                    }}
                  >
                    <Icon className="text-[18px] sm:text-[21px]" style={{ color: tech.color }} />
                  </div>
                  <span
                    className="text-[10px] sm:text-xs font-mono font-bold tracking-tight whitespace-nowrap"
                    style={{
                      color: isHovered ? '#FFFFFF' : 'rgba(235, 240, 250, 0.92)',
                      textShadow: isHovered ? `0 0 8px ${tech.color}` : '0 1px 3px rgba(0,0,0,0.8)',
                    }}
                  >
                    {tech.name}
                  </span>
                </div>
              </div>
            );
          })}
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-3 text-[11px] font-mono text-stone-400">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
          <span>Drag or swipe to rotate 3D sphere</span>
        </span>
        <span className="text-stone-500 hidden sm:inline">•</span>
        <span className="text-stone-400 hidden sm:inline">
          Click any node to inspect proficiency
        </span>
      </div>

      {selectedTech && (
        <div className="mt-4 p-3.5 rounded-2xl bg-[#0f1322]/95 border border-emerald-500/40 shadow-2xl flex items-center gap-3 max-w-sm w-full">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 border border-white/10"
            style={{ backgroundColor: `${selectedTech.color}20` }}
          >
            {React.createElement(selectedTech.icon, {
              className: 'text-2xl',
              style: { color: selectedTech.color },
            })}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <h4 className="font-bold text-white text-sm truncate">{selectedTech.name}</h4>
              <span className="text-[10px] font-mono uppercase text-emerald-400 font-bold">
                {selectedTech.level ? `${selectedTech.level}%` : selectedTech.category}
              </span>
            </div>
            <p className="text-[11px] text-stone-400 truncate">
              {selectedTech.category.toUpperCase()} • Production Stack
            </p>
          </div>
          <button
            type="button"
            onClick={() => setSelectedTech(null)}
            className="text-stone-400 hover:text-white text-xs px-2.5 py-1 rounded-md bg-white/5 cursor-pointer"
          >
            Close
          </button>
        </div>
      )}
    </div>
  );
}
