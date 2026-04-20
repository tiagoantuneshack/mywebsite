import React, { useRef, useState } from 'react';
import {
  FileText, Send, MessageCircle, PhoneCall,
  Rocket, Eye, CreditCard
} from 'lucide-react';
import GlowOrb from './GlowOrb';
import { useScrollReveal } from './useScrollReveal';

const steps = [
  {
    num: '01',
    icon: FileText,
    title: 'Cahier des charges',
    desc: 'Téléchargez notre PDF ou remplissez le formulaire multi-étapes directement sur le site.',
    tag: 'Étape initiale',
    color: 'cyan',
    detail: 'Option A : PDF vierge à remplir • Option B : formulaire guidé en 3 étapes avec génération auto',
  },
  {
    num: '02',
    icon: Send,
    title: 'Envoi du PDF',
    desc: 'Envoyez votre cahier des charges rempli à contact@nvx-digital.com — un seul clic suffit.',
    tag: 'Transmission',
    color: 'violet',
    detail: 'Le bouton "Envoyer par email" ouvre votre client mail avec toutes vos infos pré-remplies.',
  },
  {
    num: '03',
    icon: MessageCircle,
    title: 'Réponse sous 24h',
    desc: 'Confirmation de réception + proposition de créneau pour un appel découverte.',
    tag: 'Garantie 24h',
    color: 'cyan',
    detail: 'Vous recevez un email de confirmation et au moins 2 créneaux disponibles pour un call.',
  },
  {
    num: '04',
    icon: PhoneCall,
    title: 'Call découverte',
    desc: '15-20 min pour valider vos besoins, votre budget et vous conseiller personnellement.',
    tag: 'Gratuit',
    color: 'violet',
    detail: 'Discussion libre, sans engagement. Nous définissons ensemble la feuille de route.',
  },
  {
    num: '05',
    icon: Rocket,
    title: 'Création du site',
    desc: 'Maquette envoyée sous 24h. Site complet livré en 48h max après validation.',
    tag: 'Livraison 48h',
    color: 'cyan',
    detail: 'Design moderne, code propre, SEO intégré, responsive et optimisé dès la livraison.',
  },
  {
    num: '06',
    icon: Eye,
    title: 'Preview & retours',
    desc: 'Lien de prévisualisation privé partagé. 2 rounds de modifications inclus sans frais.',
    tag: 'Modifications incluses',
    color: 'violet',
    detail: 'Vous testez votre site sur un lien privé avant toute mise en ligne officielle.',
  },
  {
    num: '07',
    icon: CreditCard,
    title: 'Paiement & mise en ligne',
    desc: 'Paiement sécurisé (Stripe ou virement). Mise en ligne immédiate après confirmation.',
    tag: 'Paiement sécurisé',
    color: 'cyan',
    detail: 'Stripe, carte bancaire ou virement SEPA. Facture professionnelle fournie.',
  },
];

function StepCard({ step, index, isLeft }) {
  const [ref, isVisible] = useScrollReveal(0.2);
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50 });

  const isCyan = step.color === 'cyan';
  const accentColor = isCyan ? 'rgba(56,220,220,' : 'rgba(139,92,246,';
  const accentHsl = isCyan ? 'hsl(185,80%,55%)' : 'hsl(270,60%,60%)';

  const handleMouse = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      x: ((y - cy) / cy) * -8,
      y: ((x - cx) / cx) * 8,
      gx: (x / rect.width) * 100,
      gy: (y / rect.height) * 100,
    });
  };

  const handleLeave = () => setTilt({ x: 0, y: 0, gx: 50, gy: 50 });

  return (
    <div
      ref={ref}
      className={`flex items-center gap-0 w-full ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? 'translateX(0) translateY(0)'
          : `translateX(${isLeft ? '-60px' : '60px'}) translateY(20px)`,
        transition: `all 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.12}s`,
      }}
    >
      {/* Card */}
      <div className="w-full md:w-[calc(50%-3rem)]">
        <div
          ref={cardRef}
          onMouseMove={handleMouse}
          onMouseLeave={handleLeave}
          className="relative overflow-hidden rounded-3xl border border-white/10 p-6 md:p-8"
          style={{
            transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${tilt.x !== 0 || tilt.y !== 0 ? 1.03 : 1})`,
            transition: 'transform 0.45s cubic-bezier(0.03, 0.98, 0.52, 0.99)',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.018) 100%)',
            backdropFilter: 'blur(24px)',
            boxShadow: tilt.x !== 0 || tilt.y !== 0
              ? `0 25px 50px rgba(0,0,0,0.4), 0 0 0 1px ${accentColor}0.15)`
              : `0 8px 32px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.06)`,
          }}
        >
          {/* Inner glow on hover */}
          <div
            className="absolute inset-0 pointer-events-none rounded-3xl transition-opacity duration-500"
            style={{
              background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, ${accentColor}0.10), transparent 65%)`,
              opacity: tilt.x !== 0 || tilt.y !== 0 ? 1 : 0,
            }}
          />
          {/* Top shimmer line */}
          <div
            className="absolute top-0 left-8 right-8 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${accentColor}0.4), transparent)`,
            }}
          />

          <div className="relative z-10">
            {/* Tag */}
            <div className="flex items-center gap-2 mb-4">
              <span
                className="text-[10px] font-inter font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full"
                style={{
                  background: `${accentColor}0.1)`,
                  border: `1px solid ${accentColor}0.2)`,
                  color: accentHsl,
                }}
              >
                {step.tag}
              </span>
            </div>

            {/* Icon + title */}
            <div className="flex items-start gap-4 mb-3">
              <div
                className="shrink-0 w-11 h-11 rounded-2xl flex items-center justify-center"
                style={{
                  background: `${accentColor}0.12)`,
                  border: `1px solid ${accentColor}0.25)`,
                  boxShadow: `0 0 16px ${accentColor}0.08)`,
                }}
              >
                <step.icon className="w-5 h-5" style={{ color: accentHsl }} />
              </div>
              <div>
                <h3 className="font-space font-bold text-lg text-foreground leading-tight">{step.title}</h3>
                <p className="font-inter text-sm text-muted-foreground mt-1.5 leading-relaxed">{step.desc}</p>
              </div>
            </div>

            {/* Detail line */}
            <div
              className="mt-4 pt-4 border-t text-xs font-inter text-muted-foreground/70 leading-relaxed"
              style={{ borderColor: 'rgba(255,255,255,0.06)' }}
            >
              {step.detail}
            </div>
          </div>
        </div>
      </div>

      {/* Spacer for desktop (line connector is absolute) */}
      <div className="hidden md:block w-24 shrink-0" />
    </div>
  );
}

export default function ProcessTimeline() {
  const [titleRef, titleVisible] = useScrollReveal(0.2);

  return (
    <section id="process" className="relative py-24 md:py-32 overflow-hidden">
      <GlowOrb color="cyan" size={500} top="5%" left="-15%" delay={0} />
      <GlowOrb color="violet" size={450} bottom="5%" right="-10%" delay={1.5} />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div
          ref={titleRef}
          className="text-center mb-20"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-inter font-medium mb-5">
            Notre processus
          </span>
          <h2 className="font-space font-bold text-3xl md:text-5xl text-foreground">
            De l'idée à la mise en ligne
          </h2>
          <p className="font-inter text-muted-foreground mt-4 max-w-xl mx-auto text-base">
            7 étapes claires, transparentes et rapides — pour un résultat impeccable.
          </p>
        </div>

        {/* Timeline container */}
        <div className="relative">
          {/* Vertical line (desktop only) */}
          <div
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              background: 'linear-gradient(180deg, transparent 0%, rgba(56,220,220,0.2) 10%, rgba(139,92,246,0.2) 50%, rgba(56,220,220,0.2) 90%, transparent 100%)',
            }}
          />

          {/* Steps */}
          <div className="flex flex-col gap-8 md:gap-12">
            {steps.map((step, i) => (
              <div key={step.num} className="relative">
                {/* Center dot (desktop) */}
                <div className="hidden md:flex absolute left-1/2 top-8 -translate-x-1/2 -translate-y-1/2 z-20 flex-col items-center">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-space font-bold text-xs"
                    style={{
                      background: 'rgba(5,5,15,0.9)',
                      border: step.color === 'cyan'
                        ? '1.5px solid rgba(56,220,220,0.5)'
                        : '1.5px solid rgba(139,92,246,0.5)',
                      color: step.color === 'cyan' ? 'hsl(185,80%,55%)' : 'hsl(270,60%,60%)',
                      boxShadow: step.color === 'cyan'
                        ? '0 0 16px rgba(56,220,220,0.25), 0 0 4px rgba(56,220,220,0.4)'
                        : '0 0 16px rgba(139,92,246,0.25), 0 0 4px rgba(139,92,246,0.4)',
                    }}
                  >
                    {step.num}
                  </div>
                </div>

                {/* Mobile: full width */}
                <div className="md:hidden">
                  <StepCard step={step} index={i} isLeft={true} />
                </div>

                {/* Desktop: alternating */}
                <div className="hidden md:flex items-center w-full">
                  {i % 2 === 0 ? (
                    <>
                      {/* Left card */}
                      <div className="w-[calc(50%-3rem)] pr-0">
                        <StepCardDesktop step={step} index={i} side="left" />
                      </div>
                      <div className="w-24 shrink-0" />
                      <div className="w-[calc(50%-3rem)]" />
                    </>
                  ) : (
                    <>
                      <div className="w-[calc(50%-3rem)]" />
                      <div className="w-24 shrink-0" />
                      {/* Right card */}
                      <div className="w-[calc(50%-3rem)] pl-0">
                        <StepCardDesktop step={step} index={i} side="right" />
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepCardDesktop({ step, index, side }) {
  const [ref, isVisible] = useScrollReveal(0.2);
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0, gx: 50, gy: 50 });

  const isCyan = step.color === 'cyan';
  const accentColor = isCyan ? 'rgba(56,220,220,' : 'rgba(139,92,246,';
  const accentHsl = isCyan ? 'hsl(185,80%,55%)' : 'hsl(270,60%,60%)';

  const handleMouse = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    setTilt({
      x: ((y - cy) / cy) * -7,
      y: ((x - cx) / cx) * 7,
      gx: (x / rect.width) * 100,
      gy: (y / rect.height) * 100,
    });
  };

  const handleLeave = () => setTilt({ x: 0, y: 0, gx: 50, gy: 50 });

  const isHovered = tilt.x !== 0 || tilt.y !== 0;

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible
          ? 'translateX(0) translateY(0)'
          : `translateX(${side === 'left' ? '-50px' : '50px'}) translateY(20px)`,
        transition: `all 0.7s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.1}s`,
      }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouse}
        onMouseLeave={handleLeave}
        className="relative overflow-hidden rounded-3xl border border-white/10 p-6"
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${isHovered ? 1.03 : 1})`,
          transition: 'transform 0.45s cubic-bezier(0.03, 0.98, 0.52, 0.99), box-shadow 0.45s ease',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0.018) 100%)',
          backdropFilter: 'blur(24px)',
          boxShadow: isHovered
            ? `0 30px 60px rgba(0,0,0,0.45), 0 0 0 1px ${accentColor}0.2), 0 0 40px ${accentColor}0.06)`
            : `0 8px 32px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.06)`,
        }}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 pointer-events-none rounded-3xl"
          style={{
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, ${accentColor}0.10), transparent 65%)`,
            opacity: isHovered ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}
        />
        {/* Shimmer top */}
        <div
          className="absolute top-0 left-6 right-6 h-px"
          style={{ background: `linear-gradient(90deg, transparent, ${accentColor}0.35), transparent)` }}
        />

        <div className="relative z-10">
          <span
            className="text-[10px] font-inter font-semibold tracking-widest uppercase px-2.5 py-1 rounded-full inline-block mb-3"
            style={{
              background: `${accentColor}0.1)`,
              border: `1px solid ${accentColor}0.2)`,
              color: accentHsl,
            }}
          >
            {step.tag}
          </span>

          <div className="flex items-start gap-3 mb-3">
            <div
              className="shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: `${accentColor}0.12)`,
                border: `1px solid ${accentColor}0.25)`,
                boxShadow: `0 0 20px ${accentColor}0.1)`,
              }}
            >
              <step.icon className="w-4 h-4" style={{ color: accentHsl }} />
            </div>
            <div>
              <h3 className="font-space font-bold text-base text-foreground leading-tight">{step.title}</h3>
              <p className="font-inter text-xs text-muted-foreground mt-1.5 leading-relaxed">{step.desc}</p>
            </div>
          </div>

          <div
            className="pt-3 border-t text-[11px] font-inter text-muted-foreground/60 leading-relaxed"
            style={{ borderColor: 'rgba(255,255,255,0.06)' }}
          >
            {step.detail}
          </div>
        </div>
      </div>
    </div>
  );
}