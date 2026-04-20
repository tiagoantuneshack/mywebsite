import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import GlowOrb from './GlowOrb';
import ThreeScene from './ThreeScene';

export default function HeroSection({ heroImg }) {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Modern glass office building at night"
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/75 to-background" />
      </div>

      {/* Three.js 3D scene — right side */}
      <div className="absolute inset-0 pointer-events-none hidden md:block">
        <div className="absolute right-0 top-0 w-1/2 h-full opacity-80">
          <ThreeScene />
        </div>
        {/* Fade left edge of 3D */}
        <div
          className="absolute right-0 top-0 w-1/2 h-full"
          style={{ background: 'linear-gradient(90deg, hsl(240,20%,2%) 0%, transparent 30%, transparent 70%, hsl(240,20%,2%) 100%)' }}
        />
      </div>

      <GlowOrb color="cyan" size={500} top="-10%" left="5%" delay={0} />
      <GlowOrb color="violet" size={400} top="20%" right="5%" delay={2} />
      <GlowOrb color="mixed" size={350} bottom="10%" left="35%" delay={1} />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-inter text-muted-foreground">Création de sites web professionnels</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-space font-bold text-4xl sm:text-5xl md:text-7xl leading-tight mb-6"
        >
          Votre site web
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            livré en 48h
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-muted-foreground text-lg md:text-xl font-inter max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          NVX Digital conçoit des sites web sur-mesure, modernes et performants.
          Du cahier des charges à la mise en ligne — en un temps record.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo('contact')}
            className="px-8 py-4 rounded-3xl font-inter font-semibold text-primary-foreground bg-primary hover:shadow-xl hover:shadow-primary/25 hover:-translate-y-1 transition-all duration-500"
          >
            Démarrer mon projet
          </button>
          <button
            onClick={() => scrollTo('process')}
            className="px-8 py-4 rounded-3xl font-inter font-medium text-foreground border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:-translate-y-1 transition-all duration-500"
          >
            Comment ça marche ?
          </button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <button onClick={() => scrollTo('process')} className="animate-float">
          <ArrowDown className="w-5 h-5 text-muted-foreground" />
        </button>
      </motion.div>
    </section>
  );
}