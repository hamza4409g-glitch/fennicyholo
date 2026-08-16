import React, { useEffect, useRef } from 'react';

export interface FluidTrailProps {
  /** Primary fluid color (Electric / Royal Blue) */
  color?: string;
  /** Secondary highlight color (Subtle Cyan-Blue) */
  highlightColor?: string;
  /** Deep shadow/base color (Deep Blue) */
  deepColor?: string;
  /** Opacity factor for subtle background blending (0.1 - 0.8) */
  opacity?: number;
  /** Trail length / lifespan factor (default: 0.92) */
  damping?: number;
  /** Base particle / ribbon radius (default: 32) */
  radius?: number;
  /** CSS class names */
  className?: string;
}

interface TrailPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  maxAge: number;
  size: number;
  color: string;
}

/**
 * Originkit Fluid Trail Component
 * A high-performance, subtle electric-blue fluid cursor trail
 * designed for dark-theme modern AI interfaces.
 */
export const FluidTrail: React.FC<FluidTrailProps> = ({
  color = '#2563eb', // Electric Royal Blue
  highlightColor = '#38bdf8', // Subtle Cyan Highlight
  deepColor = '#1e3a8a', // Deep Blue Base
  opacity = 0.38,
  damping = 0.93,
  radius = 28,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    // Only activate on devices with a precision pointer (mouse)
    if (typeof window === 'undefined') return;
    const isPointerFine = window.matchMedia('(pointer: fine)').matches;
    const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isPointerFine || isReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const points: TrailPoint[] = [];
    const maxPoints = 85;
    let mouse = { x: -1000, y: -1000, vx: 0, vy: 0, active: false };
    let lastMouse = { x: -1000, y: -1000, time: performance.now() };

    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();
    window.addEventListener('resize', handleResize, { passive: true });

    const handlePointerMove = (e: PointerEvent) => {
      const now = performance.now();
      const dt = Math.max(1, now - lastMouse.time);
      const vx = (e.clientX - lastMouse.x) / dt;
      const vy = (e.clientY - lastMouse.y) / dt;

      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.vx = vx * 8;
      mouse.vy = vy * 8;
      mouse.active = true;

      // Spawn fluid nodes along the cursor path
      const speed = Math.hypot(vx, vy);
      const stepCount = Math.min(6, Math.max(1, Math.floor(speed * 2)));

      for (let i = 0; i < stepCount; i++) {
        const t = i / stepCount;
        const interpX = lastMouse.x + (e.clientX - lastMouse.x) * t;
        const interpY = lastMouse.y + (e.clientY - lastMouse.y) * t;

        // Choose from gradient spectrum: deep royal blue, electric blue, soft cyan highlight
        const rand = Math.random();
        const pointColor =
          rand > 0.7 ? highlightColor : rand > 0.3 ? color : deepColor;

        points.push({
          x: interpX + (Math.random() - 0.5) * 6,
          y: interpY + (Math.random() - 0.5) * 6,
          vx: (mouse.vx + (Math.random() - 0.5) * 1.5) * 0.4,
          vy: (mouse.vy + (Math.random() - 0.5) * 1.5) * 0.4,
          age: 0,
          maxAge: 32 + Math.random() * 24,
          size: (radius + Math.min(speed * 12, 28)) * (0.8 + Math.random() * 0.4),
          color: pointColor,
        });
      }

      if (points.length > maxPoints) {
        points.splice(0, points.length - maxPoints);
      }

      lastMouse.x = e.clientX;
      lastMouse.y = e.clientY;
      lastMouse.time = now;
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    // Render loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw fluid particles with soft glow and additive blend
      ctx.globalCompositeOperation = 'screen';

      for (let i = points.length - 1; i >= 0; i--) {
        const p = points[i];
        p.age++;
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= damping;
        p.vy *= damping;

        const life = 1 - p.age / p.maxAge;
        if (life <= 0) {
          points.splice(i, 1);
          continue;
        }

        // Fluid ribbon connections between adjacent points
        if (i > 0) {
          const next = points[i - 1];
          const midX = (p.x + next.x) / 2;
          const midY = (p.y + next.y) / 2;
          const dist = Math.hypot(p.x - next.x, p.y - next.y);

          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.quadraticCurveTo(midX, midY, next.x, next.y);
            ctx.strokeStyle = p.color;
            ctx.lineWidth = p.size * life * 0.75;
            ctx.lineCap = 'round';
            ctx.globalAlpha = life * opacity * 0.65;
            ctx.stroke();
          }
        }

        // Radial fluid glow node
        const currentRadius = p.size * (0.4 + (1 - life) * 0.8);
        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          currentRadius
        );

        grad.addColorStop(0, p.color);
        grad.addColorStop(0.45, p.color);
        grad.addColorStop(1, 'rgba(14, 25, 50, 0)');

        ctx.fillStyle = grad;
        ctx.globalAlpha = life * opacity;
        ctx.beginPath();
        ctx.arc(p.x, p.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [color, highlightColor, deepColor, opacity, damping, radius]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-0 h-full w-full select-none overflow-hidden ${className}`}
      style={{
        pointerEvents: 'none',
        mixBlendMode: 'screen',
      }}
    />
  );
};

export default FluidTrail;
