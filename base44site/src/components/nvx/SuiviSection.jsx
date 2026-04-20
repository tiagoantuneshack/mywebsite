import React from 'react';
import { Shield, RefreshCw, Database, Headphones, BarChart3 } from 'lucide-react';
import GlassCard from './GlassCard';
import GlowOrb from './GlowOrb';
import { useScrollReveal } from './useScrollReveal';

const features = [
  { icon: Shield, label: 'Hébergement sécurisé' },
  { icon: RefreshCw, label: 'Mises à jour hebdomadaires' },
  { icon: Database, label: 'Sauvegardes automatiques' },
  { icon: Headphones, label: 'Support prioritaire < 4h' },
  { icon: BarChart3, label: 'Analytics & rapports mensuels' },
];

export default function SuiviSection({ officeImg }) {
  const [ref, isVisible] = useScrollReveal(0.15);
  const [titleRef, titleVisible] = useScrollReveal(0.2);

  return (
    <section id="suivi" className="relative py-24 md:py-32 overflow-hidden">
      <GlowOrb color="mixed" size={500} top="50%" left="50%" delay={1} />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div
          ref={titleRef}
          className="text-center mb-16"
          style={{
            opacity: titleVisible ? 1 : 0,
            transform: titleVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-inter font-medium mb-4">
            Option de suivi
          </span>
          <h2 className="font-space font-bold text-3xl md:text-5xl text-foreground">
            Accompagnement continu
          </h2>
          <p className="font-inter text-muted-foreground mt-4 max-w-xl mx-auto">
            Optionnel — gardez votre site performant et à jour sans effort.
          </p>
        </div>

        <div
          ref={ref}
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? 'translateY(0) scale(1)' : 'translateY(40px) scale(0.98)',
            transition: 'all 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <GlassCard glowColor="cyan" className="p-8 md:p-12">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="font-space font-bold text-5xl text-foreground">79</span>
                  <span className="font-inter text-muted-foreground text-lg">€ / mois</span>
                </div>
                <p className="font-inter text-sm text-muted-foreground mb-8 leading-relaxed">
                  Tout inclus pour que votre site reste rapide, sécurisé et toujours à jour. 
                  Vous pouvez aussi rester sur la livraison classique sans suivi.
                </p>
                <ul className="space-y-4">
                  {features.map(({ icon: Icon, label }) => (
                    <li key={label} className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-primary/10 border border-primary/20">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="font-inter text-sm text-foreground/80">{label}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="mt-8 px-8 py-3 rounded-2xl bg-primary text-primary-foreground font-inter font-semibold text-sm hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-1 transition-all duration-500"
                >
                  En savoir plus
                </button>
              </div>
              <div className="relative rounded-3xl overflow-hidden aspect-video">
                <img
                  src={officeImg}
                  alt="Bureau moderne avec éclairage ambiant"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
}