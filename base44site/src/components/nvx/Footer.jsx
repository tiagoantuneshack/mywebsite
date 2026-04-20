import React from 'react';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-space font-bold text-lg text-foreground">NVX</span>
          <span className="font-space text-sm text-primary font-medium">Digital</span>
        </div>
        <p className="text-sm text-muted-foreground font-inter">
          © {new Date().getFullYear()} NVX Digital. Tous droits réservés.
        </p>
        <a
          href="mailto:contact@nvx-digital.com"
          className="text-sm text-muted-foreground hover:text-primary font-inter transition-colors duration-300"
        >
          contact@nvx-digital.com
        </a>
      </div>
    </footer>
  );
}