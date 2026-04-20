import React from 'react';
import { Check, Sparkles } from 'lucide-react';
import GlassCard from './GlassCard';
import GlowOrb from './GlowOrb';
import FloatingCards3D from './FloatingCards3D';
import { useScrollReveal } from './useScrollReveal';

const plans = [
  {
    name: 'Essentiel',
    price: '300',
    desc: 'Site vitrine simple',
    pages: '1 à 5 pages',
    features: ['Design responsive', 'Formulaire de contact', 'SEO de base', 'Livraison 48h'],
    glow: 'cyan',
    popular: false,
  },
  {
    name: 'Pro',
    price: '500',
    desc: 'Portfolio + Blog',
    pages: '6 à 10 pages',
    features: ['Tout de Essentiel', 'Blog intégré', 'Portfolio dynamique', 'Animations avancées', 'Livraison 48h'],
    glow: 'violet',
    popular: true,
  },
  {
    name: 'Business',
    price: '800',
    desc: 'E-commerce / SaaS',
    pages: '10 à 20 pages',
    features: ['Tout de Pro', 'Paiement en ligne', 'Dashboard admin', 'Comptes utilisateurs', 'API externes'],
    glow: 'cyan',
    popular: false,
  },
  {
    name: 'Sur-mesure',
    price: 'Devis',
    desc: 'Projet complexe',
    pages: '20+ pages',
    features: ['Architecture custom', 'Fonctionnalités illimitées', 'Support dédié', 'Délai personnalisé'],
    glow: 'violet',
    popular: false,
  },
];

function PricingCard({ plan, index }) {
  const [ref, isVisible] = useScrollReveal(0.15);

  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(50px)',
        transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.12}s`,
      }}
    >
      <GlassCard
        glowColor={plan.glow}
        className={`p-6 md:p-8 h-full flex flex-col ${
          plan.popular ? 'border-primary/30 shadow-lg shadow-primary/5' : ''
        }`}
      >
        {plan.popular && (
          <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit mb-4">
            <Sparkles className="w-3 h-3 text-primary" />
            <span className="text-xs font-inter font-medium text-primary">Populaire</span>
          </div>
        )}
        <h3 className="font-space font-bold text-xl text-foreground">{plan.name}</h3>
        <p className="font-inter text-sm text-muted-foreground mt-1">{plan.desc}</p>
        <div className="mt-5 mb-1">
          <span className="font-space font-bold text-4xl text-foreground">
            {plan.price === 'Devis' ? '' : plan.price}
          </span>
          {plan.price !== 'Devis' ? (
            <span className="text-muted-foreground font-inter text-sm">€</span>
          ) : (
            <span className="font-space font-bold text-3xl text-foreground">Sur devis</span>
          )}
        </div>
        <p className="text-xs text-muted-foreground font-inter mb-6">{plan.pages}</p>

        <ul className="space-y-3 flex-1">
          {plan.features.map((f) => (
            <li key={f} className="flex items-start gap-2.5">
              <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <span className="text-sm font-inter text-foreground/80">{f}</span>
            </li>
          ))}
        </ul>

        <button
          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          className={`mt-8 w-full py-3 rounded-2xl font-inter font-semibold text-sm transition-all duration-500 hover:-translate-y-1 ${
            plan.popular
              ? 'bg-primary text-primary-foreground hover:shadow-xl hover:shadow-primary/25'
              : 'border border-white/10 bg-white/5 text-foreground hover:bg-white/10'
          }`}
        >
          {plan.price === 'Devis' ? 'Demander un devis' : 'Choisir cette offre'}
        </button>
      </GlassCard>
    </div>
  );
}

export default function PricingSection() {
  const [titleRef, titleVisible] = useScrollReveal(0.2);

  return (
    <section id="pricing" className="relative py-24 md:py-32 overflow-hidden">
      {/* 3D floating panels background */}
      <div className="absolute inset-0 pointer-events-none opacity-30 hidden md:block">
        <FloatingCards3D />
      </div>
      <GlowOrb color="violet" size={500} top="5%" right="-10%" delay={0.5} />
      <GlowOrb color="cyan" size={400} bottom="5%" left="-5%" delay={2} />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div
          ref={titleRef}
          className="text-center mb-16"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-accent/20 bg-accent/5 text-accent text-xs font-inter font-medium mb-4">
            Tarifs transparents
          </span>
          <h2 className="font-space font-bold text-3xl md:text-5xl text-foreground">
            Des prix clairs, sans surprise
          </h2>
          <p className="font-inter text-muted-foreground mt-4 max-w-xl mx-auto">
            Choisissez l'offre qui correspond à vos besoins. Tous nos sites sont livrés en 48h.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <PricingCard key={plan.name} plan={plan} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}