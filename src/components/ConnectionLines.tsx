import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { TechCardGroup } from "../data/skills";
import { useTheme } from "../context/ThemeContext";

interface CurveConnection {
  id: string;
  d: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  durationSec: number;
}

interface ConnectionLinesProps {
  groups: TechCardGroup[];
  hoveredCardId: string | null;
  stageRef: React.RefObject<HTMLDivElement>;
  cubeZoneRef: React.RefObject<HTMLDivElement>;
  cardAnchorsRef: React.MutableRefObject<Record<string, HTMLSpanElement | null>>;
}

export default function ConnectionLines({
  groups,
  hoveredCardId,
  stageRef,
  cubeZoneRef,
  cardAnchorsRef,
}: ConnectionLinesProps) {
  const { isNight } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isNightRef = useRef(isNight);

  const [size, setSize] = useState({ w: 1280, h: 660 });
  const [curves, setCurves] = useState<CurveConnection[]>([]);

  useEffect(() => {
    isNightRef.current = isNight;
  }, [isNight]);

  const recompute = () => {
    const stage = stageRef.current;
    const cubeZone = cubeZoneRef.current;
    if (!stage || !cubeZone) return;

    const sRect = stage.getBoundingClientRect();
    const cRect = cubeZone.getBoundingClientRect();
    if (sRect.width === 0 || sRect.height === 0) return;

    setSize({ w: sRect.width, h: sRect.height });

    const cubeCx = cRect.left + cRect.width / 2 - sRect.left;
    const cubeCy = cRect.top + cRect.height / 2 - sRect.top;
    const perimeterRadius = Math.min(cRect.width, cRect.height) * 0.42;

    const next: CurveConnection[] = [];
    for (const group of groups) {
      const anchor = cardAnchorsRef.current[group.id];
      if (!anchor) continue;

      const aRect = anchor.getBoundingClientRect();
      const x1 = aRect.left + aRect.width / 2 - sRect.left;
      const y1 = aRect.top + aRect.height / 2 - sRect.top;

      const rad = (group.cubeAnchorAngleDeg * Math.PI) / 180;
      const x2 = cubeCx + Math.cos(rad) * perimeterRadius;
      const y2 = cubeCy - Math.sin(rad) * perimeterRadius;

      // Smooth cubic Bezier curve from card anchor toward central cube perimeter
      const dx = x2 - x1;
      const ctrl1X = x1 + dx * 0.52;
      const ctrl1Y = y1;
      const ctrl2X = x1 + dx * 0.68;
      const ctrl2Y = y2;

      const d = `M ${x1.toFixed(1)},${y1.toFixed(1)} C ${ctrl1X.toFixed(1)},${ctrl1Y.toFixed(1)} ${ctrl2X.toFixed(1)},${ctrl2Y.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`;

      next.push({
        id: group.id,
        d,
        startX: x1,
        startY: y1,
        endX: x2,
        endY: y2,
        durationSec: group.travelDurationSec,
      });
    }

    setCurves(next);
  };

  useLayoutEffect(() => {
    recompute();
  }, [isNight]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const ro = new ResizeObserver(() => recompute());
    ro.observe(stage);
    window.addEventListener("resize", recompute);
    const t = window.setTimeout(recompute, 320);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", recompute);
      window.clearTimeout(t);
    };
  }, []);

  // Subtle restrained ambient canvas motes behind the cube (no excessive clutter)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let w = 0;
    let h = 0;
    let rafId = 0;

    const motes = Array.from({ length: 20 }, () => ({
      nx: 0.22 + Math.random() * 0.56,
      ny: 0.14 + Math.random() * 0.72,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: (Math.random() - 0.5) * 0.00018,
      r: Math.random() * 1.3 + 0.7,
      phase: Math.random() * Math.PI * 2,
    }));

    const resize = () => {
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      const dark = isNightRef.current;

      for (const m of motes) {
        if (!prefersReducedMotion) {
          m.nx += m.vx;
          m.ny += m.vy;
          m.phase += 0.015;
          if (m.nx < 0.15 || m.nx > 0.85) m.vx *= -1;
          if (m.ny < 0.1 || m.ny > 0.9) m.vy *= -1;
        }

        const alpha = 0.18 + ((Math.sin(m.phase) + 1) / 2) * 0.42;
        const x = m.nx * w;
        const y = m.ny * h;

        ctx.beginPath();
        ctx.arc(x, y, m.r, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(232, 201, 135, ${alpha})`
          : `rgba(166, 61, 47, ${alpha * 0.8})`;
        ctx.fill();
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
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-visible"
    >
      {/* Subtle Ambient Dust Canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Smooth Curved SVG Connecting Lines + Traveling Glowing Particles (Desktop lg+) */}
      <svg
        viewBox={`0 0 ${size.w} ${size.h}`}
        className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block"
      >
        <defs>
          <filter
            id="connector-particle-glow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {curves.map((curve) => {
          const isActive = hoveredCardId === curve.id;
          const isDimmed =
            hoveredCardId !== null && hoveredCardId !== curve.id;

          return (
            <g
              key={curve.id}
              opacity={isDimmed ? 0.3 : 1}
              className="transition-opacity duration-300"
            >
              {/* Base Smooth Curve */}
              <path
                id={`conn-path-${curve.id}`}
                d={curve.d}
                fill="none"
                stroke={
                  isActive
                    ? "var(--tech-line-active)"
                    : "var(--tech-line-stroke)"
                }
                strokeWidth={isActive ? 1.75 : 1.15}
                className="transition-[stroke,stroke-width] duration-300"
              />

              {/* Cube-side Endpoint Node */}
              <circle
                cx={curve.endX}
                cy={curve.endY}
                r={isActive ? 3.5 : 2.6}
                fill="var(--tech-particle-color)"
                filter="url(#connector-particle-glow)"
              />

              {/* Traveling Glowing Energy Particle along the Bezier Curve */}
              <circle
                r={isActive ? 3.2 : 2.3}
                fill="var(--tech-particle-color)"
                filter="url(#connector-particle-glow)"
              >
                <animateMotion
                  dur={`${curve.durationSec}s`}
                  repeatCount="indefinite"
                  keyPoints="0;1;0"
                  keyTimes="0;0.5;1"
                  calcMode="spline"
                  keySplines="0.42 0 0.58 1;0.42 0 0.58 1"
                >
                  <mpath href={`#conn-path-${curve.id}`} />
                </animateMotion>
              </circle>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
