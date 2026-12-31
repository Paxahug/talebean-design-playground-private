import { useEffect, useRef } from 'react';
import type { MotionMood } from '@/content/storymotion-content';

interface MotionCanvasStageProps {
  mood: MotionMood;
  active: boolean;
  motionEnabled: boolean;
  intensity?: 'subtle' | 'cinematic';
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  kind: 'mote' | 'bubble' | 'creature';
}

export function MotionCanvasStage({
  mood,
  active,
  motionEnabled,
  intensity = 'cinematic',
  className,
}: MotionCanvasStageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!motionEnabled) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let rafId = 0;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const countBase = intensity === 'cinematic' ? 28 : 16;
    const particles: Particle[] = [];

    for (let i = 0; i < countBase; i++) {
      const isBubble = mood === 'ocean' && i % 2 === 0;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: isBubble ? 2.4 + Math.random() * 5.2 : 1.2 + Math.random() * 2.6,
        vx: (Math.random() - 0.5) * (mood === 'ocean' ? 0.22 : 0.16),
        vy: isBubble
          ? -(0.28 + Math.random() * 0.42)
          : mood === 'space'
            ? (Math.random() - 0.5) * 0.12
            : -(0.1 + Math.random() * 0.24),
        alpha: 0.22 + Math.random() * 0.42,
        phase: Math.random() * Math.PI * 2,
        kind: isBubble ? 'bubble' : 'mote',
      });
    }

    // Add 3 subtle original drifting sea silhouettes along edges for ocean mood
    if (mood === 'ocean') {
      particles.push(
        {
          x: width * 0.12,
          y: height * 0.3,
          r: 14,
          vx: 0.26,
          vy: -0.05,
          alpha: 0.28,
          phase: 0.4,
          kind: 'creature',
        },
        {
          x: width * 0.84,
          y: height * 0.68,
          r: 11,
          vx: -0.22,
          vy: -0.07,
          alpha: 0.24,
          phase: 2.1,
          kind: 'creature',
        }
      );
    }

    let time = 0;

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      if (active) {
        time += 0.016;
      }

      // 1. Soft golden volumetric sunbeams from top edge
      const rayCount = mood === 'space' ? 2 : 3;
      for (let i = 0; i < rayCount; i++) {
        const sway = Math.sin(time * 0.35 + i * 1.9) * 24;
        const xStart = width * (0.24 + i * 0.26) + sway;
        const rayWidth = width * 0.15;
        const grad = ctx.createLinearGradient(xStart, 0, xStart + 40, height * 0.85);
        const rayAlpha = (intensity === 'cinematic' ? 0.11 : 0.07) * (0.75 + 0.25 * Math.sin(time * 0.6 + i));
        grad.addColorStop(0, `rgba(255, 209, 106, ${rayAlpha.toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(255, 244, 214, ${(rayAlpha * 0.35).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 209, 106, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(xStart - rayWidth * 0.28, 0);
        ctx.lineTo(xStart + rayWidth * 0.28, 0);
        ctx.lineTo(xStart + rayWidth * 0.85, height * 0.9);
        ctx.lineTo(xStart - rayWidth * 0.45, height * 0.9);
        ctx.closePath();
        ctx.fill();
      }

      // 2. Ambient particles, bubbles & original drifting silhouettes
      for (const p of particles) {
        if (active) {
          p.x += p.vx + Math.sin(time * 0.8 + p.phase) * 0.16;
          p.y += p.vy;

          if (p.y < -24) {
            p.y = height + 20;
            p.x = Math.random() * width;
          } else if (p.y > height + 24) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x < -30) p.x = width + 24;
          if (p.x > width + 30) p.x = -24;
        }

        const pulse = 0.65 + 0.35 * Math.sin(time * 1.4 + p.phase);

        if (p.kind === 'bubble') {
          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 249, 240, ${(p.alpha * 0.72 * pulse).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
          ctx.fillStyle = `rgba(255, 249, 240, ${(p.alpha * 0.16).toFixed(3)})`;
          ctx.fill();
          // Tiny warm highlight dot
          ctx.beginPath();
          ctx.arc(p.x - p.r * 0.32, p.y - p.r * 0.32, Math.max(0.8, p.r * 0.22), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 209, 106, ${(p.alpha * 0.85).toFixed(3)})`;
          ctx.fill();
          ctx.restore();
        } else if (p.kind === 'creature') {
          // Subtle original luminous jellyfish silhouette drifting gently
          ctx.save();
          ctx.translate(p.x, p.y + Math.sin(time * 1.1 + p.phase) * 5);
          ctx.fillStyle = `rgba(255, 209, 106, ${(p.alpha * pulse).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(0, 0, p.r * 0.72, Math.PI, 0);
          ctx.quadraticCurveTo(p.r * 0.72, p.r * 0.28, 0, p.r * 0.18);
          ctx.quadraticCurveTo(-p.r * 0.72, p.r * 0.28, -p.r * 0.72, 0);
          ctx.fill();
          ctx.strokeStyle = `rgba(255, 249, 240, ${(p.alpha * 0.65 * pulse).toFixed(3)})`;
          ctx.lineWidth = 1;
          for (let t = -1; t <= 1; t++) {
            ctx.beginPath();
            ctx.moveTo(t * (p.r * 0.28), p.r * 0.18);
            ctx.quadraticCurveTo(
              t * (p.r * 0.28) + Math.sin(time * 2 + t + p.phase) * 3,
              p.r * 0.85,
              t * (p.r * 0.22),
              p.r * 1.35
            );
            ctx.stroke();
          }
          ctx.restore();
        } else {
          // Soft warm golden mote / firefly / starlight
          const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.4);
          glow.addColorStop(0, `rgba(255, 224, 138, ${(p.alpha * pulse).toFixed(3)})`);
          glow.addColorStop(0.5, `rgba(255, 209, 106, ${(p.alpha * 0.35 * pulse).toFixed(3)})`);
          glow.addColorStop(1, 'rgba(255, 209, 106, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * 3.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (active) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [mood, active, motionEnabled, intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}
