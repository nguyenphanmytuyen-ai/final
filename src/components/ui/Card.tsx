import React, { useEffect, useRef } from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'surface' | 'elevated' | 'glow' | 'gold' | 'interactive';
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = 'surface',
  children,
  className = '',
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const lit = variant === 'interactive' || variant === 'glow' || variant === 'gold';
  useEffect(() => {
    const card = cardRef.current;
    if (!card || !lit) return;
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let frame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      card.removeAttribute('data-lit');
    };
    const tick = () => {
      x += (targetX - x) * .16;
      y += (targetY - y) * .16;
      card.style.setProperty('--light-x', `${x}px`);
      card.style.setProperty('--light-y', `${y}px`);
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > .5 ? requestAnimationFrame(tick) : 0;
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== 'mouse') return;
      const rect = card.getBoundingClientRect();
      targetX = event.clientX - rect.left;
      targetY = event.clientY - rect.top;
      if (!card.hasAttribute('data-lit')) { x = targetX; y = targetY; }
      card.setAttribute('data-lit', 'true');
      if (!frame) frame = requestAnimationFrame(tick);
    };
    card.addEventListener('pointermove', move, { passive: true });
    card.addEventListener('pointerleave', stop);
    media.addEventListener('change', stop);
    return () => {
      stop();
      card.removeEventListener('pointermove', move);
      card.removeEventListener('pointerleave', stop);
      media.removeEventListener('change', stop);
    };
  }, [lit]);
  const baseStyles = 'ui-card relative min-w-0 border transition-all duration-200';

  const variantStyles = {
    surface: 'bg-[#131D38]/85 border-indigo-200/15 backdrop-blur-md shadow-[0_10px_30px_rgba(4,9,24,0.35),inset_0_1px_0_rgba(255,255,255,0.06)]',
    elevated: 'bg-[#1A2648]/95 border-indigo-200/20 shadow-[0_16px_40px_rgba(4,9,24,0.45),inset_0_1px_0_rgba(255,255,255,0.08)]',
    glow: 'bg-[#15203E]/90 border-indigo-400/40 rpg-border-glow shadow-indigo-950/40',
    gold: 'bg-gradient-to-br from-[#2B1F10]/95 via-[#1C1C3C]/95 to-[#131D38] border-amber-400/55 rpg-border-gold shadow-amber-950/30',
    interactive:
      'bg-[#131D38]/85 border-indigo-200/15 hover:border-cyan-300/45 hover:bg-[#182546]/95 cursor-pointer shadow-[0_8px_24px_rgba(4,9,24,0.3)] hover:shadow-[0_12px_32px_rgba(45,212,191,0.12)] hover:-translate-y-0.5',
  };

  return (
    <div ref={cardRef} data-surface={variant} className={`${baseStyles} ${variantStyles[variant]} ${className}`} {...props}>
      {children}
    </div>
  );
};
