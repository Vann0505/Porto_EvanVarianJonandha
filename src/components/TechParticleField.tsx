import { useEffect, useRef } from "react";
import { useTheme } from "../context/ThemeContext";

interface StarParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  pulseSpeed: number;
  isGold: boolean;
}

export default function TechParticleField() {
  const { isNight } = useTheme();
  const isNightRef = useRef(isNight);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    isNightRef.current = isNight;
  }, [isNight]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let stars: StarParticle[] = [];

    const initParticles = () => {
      const isMobile = width < 768;
      const count = isMobile ? 28 : 56;

      stars = Array.from({ length: count }, (_, idx) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.14,
        radius: Math.random() * 1.35 + 0.65,
        phase: Math.random() * Math.PI * 2,
        pulseSpeed: 0.012 + Math.random() * 0.018,
        isGold: idx % 2 === 0,
      }));
    };

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initParticles();
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const dark = isNightRef.current;

      for (const s of stars) {
        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.phase += s.pulseSpeed;

          if (s.x < -8) s.x = width + 8;
          if (s.x > width + 8) s.x = -8;
          if (s.y < -8) s.y = height + 8;
          if (s.y > height + 8) s.y = -8;
        }

        const alpha = 0.22 + ((Math.sin(s.phase) + 1) / 2) * 0.58;

        if (dark) {
          if (s.isGold) {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius * 2.6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(232, 201, 135, ${alpha * 0.18})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(238, 207, 140, ${alpha})`;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(226, 234, 248, ${alpha * 0.72})`;
            ctx.fill();
          }
        } else {
          // Light Mode: crisp burnished gold & subtle slate micro-motes on white/light-gray
          if (s.isGold) {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius * 2.4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(196, 145, 42, ${alpha * 0.15})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius * 1.05, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(181, 129, 28, ${alpha * 0.75})`;
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(92, 108, 130, ${alpha * 0.42})`;
            ctx.fill();
          }
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
