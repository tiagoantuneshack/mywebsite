import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
      style={{
        background: scrolled ? 'rgba(5, 5, 10, 0.8)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button onClick={() => scrollTo('hero')} className="flex items-center gap-2">
          <span className="font-space font-bold text-xl text-foreground">
            NVX
          </span>
          <span className="font-space text-sm text-primary font-medium">Digital</span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {[
            ['Processus', 'process'],
            ['Tarifs', 'pricing'],
            ['Suivi', 'suivi'],
          ].map(([label, id]) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300 font-inter"
            >
              {label}
            </button>
          ))}
          <button
            onClick={() => scrollTo('contact')}
            className="px-5 py-2 rounded-2xl text-sm font-medium font-inter text-primary-foreground bg-primary/90 hover:bg-primary hover:shadow-lg hover:shadow-primary/20 transition-all duration-400"
          >
            Commencer
          </button>
        </div>

        <button
          onClick={() => scrollTo('contact')}
          className="md:hidden px-4 py-2 rounded-2xl text-sm font-medium font-inter text-primary-foreground bg-primary/90"
        >
          Contact
        </button>
      </div>
    </nav>
  );
}