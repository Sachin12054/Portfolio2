import React, { useEffect, useRef, useState } from 'react';

const DesktopCursorGlow = () => {
  const glowRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!isFinePointer || reducedMotion) return;
    setEnabled(true);

    let rafId = 0;
    let targetX = -400;
    let targetY = -400;

    const updatePosition = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${targetX - 180}px, ${
          targetY - 180
        }px, 0)`;
      }
      rafId = 0;
    };

    const handleMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      if (!rafId) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={glowRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-30 h-[360px] w-[360px] rounded-full opacity-50 blur-3xl transition-opacity duration-300"
      style={{
        background:
          'radial-gradient(circle, rgba(180, 247, 46, 0.09) 0%, rgba(34, 197, 94, 0.04) 45%, transparent 72%)',
      }}
    />
  );
};

export default DesktopCursorGlow;
