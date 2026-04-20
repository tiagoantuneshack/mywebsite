import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };
    const enter = () => setIsVisible(true);
    const leave = () => setIsVisible(false);

    const addHover = () => {
      document.querySelectorAll('a, button, input, textarea, select, [role="button"]').forEach(el => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    window.addEventListener('mousemove', move);
    document.addEventListener('mouseenter', enter);
    document.addEventListener('mouseleave', leave);
    addHover();

    const observer = new MutationObserver(addHover);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseenter', enter);
      document.removeEventListener('mouseleave', leave);
      observer.disconnect();
    };
  }, [isVisible]);

  // Only show on non-touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) return null;

  return (
    <>
      <div
        className="fixed pointer-events-none z-[9999] transition-transform duration-150 ease-out"
        style={{
          left: pos.x - (isHovering ? 24 : 16),
          top: pos.y - (isHovering ? 24 : 16),
          width: isHovering ? 48 : 32,
          height: isHovering ? 48 : 32,
          opacity: isVisible ? 1 : 0,
        }}
      >
        <div
          className="w-full h-full rounded-full border transition-all duration-300 ease-out"
          style={{
            background: 'rgba(56, 220, 220, 0.08)',
            backdropFilter: 'blur(8px)',
            borderColor: isHovering ? 'rgba(56, 220, 220, 0.6)' : 'rgba(255, 255, 255, 0.2)',
            boxShadow: isHovering
              ? '0 0 20px rgba(56, 220, 220, 0.3), inset 0 0 10px rgba(56, 220, 220, 0.1)'
              : '0 0 10px rgba(56, 220, 220, 0.1)',
          }}
        />
      </div>
      <div
        className="fixed pointer-events-none z-[9999] rounded-full transition-all duration-75 ease-out"
        style={{
          left: pos.x - 3,
          top: pos.y - 3,
          width: 6,
          height: 6,
          background: 'hsl(185, 80%, 55%)',
          opacity: isVisible ? 1 : 0,
          boxShadow: '0 0 8px rgba(56, 220, 220, 0.6)',
        }}
      />
    </>
  );
}