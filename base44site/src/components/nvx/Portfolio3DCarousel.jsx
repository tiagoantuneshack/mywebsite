const db = globalThis.__B44_DB__ || { auth:{ isAuthenticated: async()=>false, me: async()=>null }, entities:new Proxy({}, { get:()=>({ filter:async()=>[], get:async()=>null, create:async()=>({}), update:async()=>({}), delete:async()=>({}) }) }), integrations:{ Core:{ UploadFile:async()=>({ file_url:'' }) } } };

import React, { useState, useRef, useEffect } from 'react';
import { useScrollReveal } from './useScrollReveal';

const PROJECTS = [
  {
    img: 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/318d4dc87_generated_image.png',
    title: 'LuxHabitat',
    tag: 'Immobilier de luxe',
    accent: '#38dcdc',
  },
  {
    img: 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/d715914e1_generated_image.png',
    title: 'MaisonNoire',
    tag: 'Mode & Luxe',
    accent: '#e5e7eb',
  },
  {
    img: 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/e43a32feb_generated_image.png',
    title: 'SaaSphere',
    tag: 'Dashboard SaaS',
    accent: '#8b5cf6',
  },
  {
    img: 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/5824952e4_generated_image.png',
    title: 'CreativeLab',
    tag: 'Agence créative',
    accent: '#22c55e',
  },
  {
    img: 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/f5c488fe8_generated_image.png',
    title: 'TableNoire',
    tag: 'Restaurant gastronomique',
    accent: '#f59e0b',
  },
  {
    img: 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/766b023de_generated_image.png',
    title: 'ChainPulse',
    tag: 'Crypto / Web3',
    accent: '#6366f1',
  },
  {
    img: 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/a8f6ba274_generated_image.png',
    title: 'Tempus',
    tag: 'Horlogerie premium',
    accent: '#e2b96f',
  },
  {
    img: 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/ceab6115b_generated_image.png',
    title: 'ForceUp',
    tag: 'Fitness & Wellness',
    accent: '#f97316',
  },
  {
    img: 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/716ac0d22_generated_image.png',
    title: 'Archvision',
    tag: "Cabinet d'architecture",
    accent: '#ffffff',
  },
  {
    img: 'https://media.db.com/images/public/69e151ebf25216aca79cf2f2/cc3c9f38a_generated_image.png',
    title: 'NeuralX',
    tag: 'Intelligence artificielle',
    accent: '#38dcdc',
  },
];

const N = PROJECTS.length;
const ANGLE_STEP = (2 * Math.PI) / N;
// Radius in px — will be set dynamically based on container width
const BASE_RADIUS = 600;

export default function Portfolio3DCarousel() {
  const [active, setActive] = useState(0);
  const [radius, setRadius] = useState(BASE_RADIUS);
  const containerRef = useRef(null);
  const isDragging = useRef(false);
  const dragStartX = useRef(0);
  const dragStartActive = useRef(0);
  const [titleRef, titleVisible] = useScrollReveal(0.1);
  const [sectionRef, sectionVisible] = useScrollReveal(0.05);

  // Responsive radius
  useEffect(() => {
    const update = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      setRadius(Math.max(280, Math.min(w * 0.42, 600)));
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const goTo = (i) => setActive(((i % N) + N) % N);
  const prev = () => goTo(active - 1);
  const next = () => goTo(active + 1);

  // Drag / swipe
  const onPointerDown = (e) => {
    isDragging.current = true;
    dragStartX.current = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    dragStartActive.current = active;
  };
  const onPointerMove = (e) => {
    if (!isDragging.current) return;
    const x = e.clientX ?? e.touches?.[0]?.clientX ?? 0;
    const delta = dragStartX.current - x;
    if (Math.abs(delta) > 60) {
      isDragging.current = false;
      goTo(dragStartActive.current + (delta > 0 ? 1 : -1));
    }
  };
  const onPointerUp = () => { isDragging.current = false; };

  return (
    <section id="portfolio" className="relative py-24 md:py-32 overflow-hidden">
      {/* Ambient background glows */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(56,220,220,0.06) 0%, transparent 65%)', filter: 'blur(80px)' }} />
        <div className="absolute top-1/4 right-0 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.07) 0%, transparent 65%)', filter: 'blur(80px)' }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div
          ref={titleRef}
          className="text-center mb-16"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-inter font-medium mb-5">
            Réalisations
          </span>
          <h2 className="font-space font-bold text-3xl md:text-5xl text-foreground">
            Nos créations récentes
          </h2>
          <p className="font-inter text-muted-foreground mt-4 max-w-lg mx-auto">
            Faites glisser pour explorer. Chaque site, une identité unique.
          </p>
        </div>

        {/* Carousel */}
        <div
          ref={sectionRef}
          style={{
            opacity: sectionVisible ? 1 : 0,
            transition: 'opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.2s',
          }}
        >
          <div
            ref={containerRef}
            className="relative mx-auto select-none"
            style={{ height: 'clamp(320px, 50vw, 520px)' }}
            onMouseDown={onPointerDown}
            onMouseMove={onPointerMove}
            onMouseUp={onPointerUp}
            onMouseLeave={onPointerUp}
            onTouchStart={onPointerDown}
            onTouchMove={onPointerMove}
            onTouchEnd={onPointerUp}
          >
            {/* 3D Scene */}
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{ perspective: '1200px' }}
            >
              <div style={{ position: 'relative', width: 0, height: 0 }}>
                {PROJECTS.map((proj, i) => {
                  // Angle relative to active (so active is always at front)
                  const offset = i - active;
                  const normalizedOffset = ((offset % N) + N) % N;
                  const shortOffset = normalizedOffset > N / 2 ? normalizedOffset - N : normalizedOffset;
                  const angle = shortOffset * ANGLE_STEP;

                  const x = Math.sin(angle) * radius;
                  const z = Math.cos(angle) * radius - radius; // shift so front card is centered
                  const absOffset = Math.abs(shortOffset);
                  const isActive = i === active;

                  // Scale & opacity based on distance from active
                  const scale = isActive ? 1 : Math.max(0.55, 1 - absOffset * 0.13);
                  const opacity = isActive ? 1 : Math.max(0.25, 1 - absOffset * 0.22);
                  const cardW = 'clamp(220px, 28vw, 380px)';

                  return (
                    <div
                      key={i}
                      onClick={() => !isActive && goTo(i)}
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        width: cardW,
                        transform: `translateX(calc(${x}px - 50%)) translateY(-50%) translateZ(${z}px) scale(${scale})`,
                        opacity,
                        transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease',
                        cursor: isActive ? 'default' : 'pointer',
                        zIndex: isActive ? 10 : 10 - absOffset,
                      }}
                    >
                      <div
                        className="rounded-2xl overflow-hidden"
                        style={{
                          border: isActive ? `1.5px solid ${proj.accent}55` : '1px solid rgba(255,255,255,0.08)',
                          boxShadow: isActive
                            ? `0 0 40px ${proj.accent}30, 0 20px 60px rgba(0,0,0,0.6)`
                            : '0 8px 32px rgba(0,0,0,0.4)',
                          transition: 'box-shadow 0.6s ease, border-color 0.6s ease',
                          background: '#05050f',
                        }}
                      >
                        {/* Browser bar */}
                        <div className="flex items-center gap-1.5 px-3 py-2" style={{ background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                          <div className="w-2 h-2 rounded-full bg-red-500/60" />
                          <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
                          <div className="w-2 h-2 rounded-full bg-green-500/60" />
                          <div className="flex-1 mx-2 h-4 rounded-full flex items-center px-2" style={{ background: 'rgba(255,255,255,0.05)' }}>
                            <div className="w-2 h-2 rounded-full mr-1.5" style={{ background: proj.accent, opacity: 0.6 }} />
                            <div className="h-1.5 rounded-full flex-1" style={{ background: 'rgba(255,255,255,0.1)' }} />
                          </div>
                        </div>
                        {/* Screenshot */}
                        <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                          <img
                            src={proj.img}
                            alt={proj.title}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              display: 'block',
                            }}
                            draggable={false}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Nav arrows */}
            <button
              onClick={prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={next}
              className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{ background: 'rgba(255,255,255,0.06)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Active info + dots */}
          <div className="text-center mt-10">
            <div
              className="inline-block px-3 py-1 rounded-full text-[11px] font-inter font-semibold tracking-wider uppercase mb-2"
              style={{
                background: `${PROJECTS[active].accent}15`,
                border: `1px solid ${PROJECTS[active].accent}35`,
                color: PROJECTS[active].accent,
                transition: 'all 0.4s ease',
              }}
            >
              {PROJECTS[active].tag}
            </div>
            <h3 className="font-space font-bold text-2xl text-foreground" style={{ transition: 'all 0.4s ease' }}>
              {PROJECTS[active].title}
            </h3>

            <div className="flex items-center justify-center gap-2 mt-5">
              {PROJECTS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="rounded-full transition-all duration-400"
                  style={{
                    width: i === active ? 24 : 6,
                    height: 6,
                    background: i === active ? PROJECTS[active].accent : 'rgba(255,255,255,0.15)',
                    transition: 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}