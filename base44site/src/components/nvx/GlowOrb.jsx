import React from 'react';

export default function GlowOrb({ color = 'cyan', size = 400, top, left, right, bottom, delay = 0 }) {
  const colors = {
    cyan: 'rgba(56, 220, 220, 0.15)',
    violet: 'rgba(139, 92, 246, 0.15)',
    mixed: 'rgba(100, 160, 230, 0.12)',
  };

  return (
    <div
      className="absolute rounded-full pointer-events-none animate-glow-pulse"
      style={{
        width: size,
        height: size,
        top,
        left,
        right,
        bottom,
        background: `radial-gradient(circle, ${colors[color]}, transparent 70%)`,
        filter: 'blur(60px)',
        animationDelay: `${delay}s`,
      }}
    />
  );
}