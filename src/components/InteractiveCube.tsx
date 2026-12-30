import { KeyboardEvent, MouseEvent as ReactMouseEvent, useEffect, useRef, useState } from "react";
import CubeGeometry from "./CubeGeometry";

interface InteractiveCubeProps {
  isCardHovered: boolean;
}

export default function InteractiveCube({
  isCardHovered,
}: InteractiveCubeProps) {
  // State 1 (Default): Tracking Disabled — cube rotates automatically on its own
  const [trackingActive, setTrackingActive] = useState(false);

  const buttonRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const middleRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const trackingRef = useRef(trackingActive);
  const cardHoveredRef = useRef(isCardHovered);
  const lastPointerRef = useRef<{ x: number; y: number; valid: boolean }>({
    x: 0,
    y: 0,
    valid: false,
  });

  useEffect(() => {
    trackingRef.current = trackingActive;
  }, [trackingActive]);

  useEffect(() => {
    cardHoveredRef.current = isCardHovered;
  }, [isCardHovered]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // 1. automaticRotation: independent continuous base rotation for all 3 geometric layers
    const automaticRotation = {
      outer: { x: -20, y: 32, z: 4 },
      middle: { x: 24, y: -42, z: -12 },
      inner: { x: -35, y: 18, z: 22 },
    };

    // 2. cursorRotation: additional damped offset active ONLY when tracking is enabled
    const targetCursorRotation = { x: 0, y: 0 };
    const cursorRotation = { x: 0, y: 0 };

    const computeCursorTarget = (clientX: number, clientY: number) => {
      const stageEl = buttonRef.current;
      if (!stageEl) return;

      const rect = stageEl.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const normX = Math.max(
        -1,
        Math.min(1, (clientX - centerX) / (window.innerWidth * 0.45))
      );
      const normY = Math.max(
        -1,
        Math.min(1, (clientY - centerY) / (window.innerHeight * 0.45))
      );

      targetCursorRotation.x = -normY * 28;
      targetCursorRotation.y = normX * 34;
    };

    const handleMouseMove = (e: MouseEvent) => {
      lastPointerRef.current = { x: e.clientX, y: e.clientY, valid: true };

      if (!trackingRef.current || prefersReducedMotion) {
        targetCursorRotation.x = 0;
        targetCursorRotation.y = 0;
        return;
      }

      computeCursorTarget(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    let rafId = 0;
    let prevTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min((now - prevTime) / 1000, 0.05);
      prevTime = now;

      if (!trackingRef.current || prefersReducedMotion) {
        targetCursorRotation.x = 0;
        targetCursorRotation.y = 0;
      } else if (lastPointerRef.current.valid) {
        computeCursorTarget(lastPointerRef.current.x, lastPointerRef.current.y);
      }

      // Smooth damping interpolation for cursorRotation (never resets automaticRotation)
      const damping = 1 - Math.pow(0.0012, dt);
      cursorRotation.x += (targetCursorRotation.x - cursorRotation.x) * damping;
      cursorRotation.y += (targetCursorRotation.y - cursorRotation.y) * damping;

      // Continuous automaticRotation runs simultaneously in BOTH tracking states
      if (!prefersReducedMotion) {
        const boost = cardHoveredRef.current ? 1.25 : 1;

        // Outer cube (224 × 224px)
        automaticRotation.outer.x += dt * 11.5 * boost;
        automaticRotation.outer.y += dt * 17.2 * boost;
        automaticRotation.outer.z += dt * 4.2 * boost;

        // Middle geometry (144 × 144px)
        automaticRotation.middle.x -= dt * 16.4 * boost;
        automaticRotation.middle.y -= dt * 23.5 * boost;
        automaticRotation.middle.z += dt * 8.6 * boost;

        // Inner geometry (74 × 74px)
        automaticRotation.inner.x += dt * 27.5 * boost;
        automaticRotation.inner.y += dt * 35.0 * boost;
        automaticRotation.inner.z -= dt * 14.0 * boost;
      }

      // finalRotation = automaticRotation + cursorRotation
      if (outerRef.current) {
        const finalX = (automaticRotation.outer.x + cursorRotation.x).toFixed(2);
        const finalY = (automaticRotation.outer.y + cursorRotation.y).toFixed(2);
        const finalZ = automaticRotation.outer.z.toFixed(2);
        outerRef.current.style.transform = `rotateX(${finalX}deg) rotateY(${finalY}deg) rotateZ(${finalZ}deg)`;
      }

      if (middleRef.current) {
        const finalX = (
          automaticRotation.middle.x +
          cursorRotation.x * 0.72
        ).toFixed(2);
        const finalY = (
          automaticRotation.middle.y +
          cursorRotation.y * 0.72
        ).toFixed(2);
        const finalZ = automaticRotation.middle.z.toFixed(2);
        middleRef.current.style.transform = `rotateX(${finalX}deg) rotateY(${finalY}deg) rotateZ(${finalZ}deg)`;
      }

      if (innerRef.current) {
        const finalX = (
          automaticRotation.inner.x +
          cursorRotation.x * 0.45
        ).toFixed(2);
        const finalY = (
          automaticRotation.inner.y +
          cursorRotation.y * 0.45
        ).toFixed(2);
        const finalZ = automaticRotation.inner.z.toFixed(2);
        innerRef.current.style.transform = `rotateX(${finalX}deg) rotateY(${finalY}deg) rotateZ(${finalZ}deg)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    lastPointerRef.current = { x: e.clientX, y: e.clientY, valid: true };
    setTrackingActive((prev) => !prev);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setTrackingActive((prev) => !prev);
    }
  };

  return (
    <div className="relative flex items-center justify-center select-none">
      {/* Soft Theme-Adaptive Ambient Halo Behind the Cube */}
      <div
        aria-hidden="true"
        style={{ background: "var(--cube-ambient-halo)" }}
        className={`pointer-events-none absolute h-72 w-72 rounded-full blur-2xl transition-transform duration-500 sm:h-80 sm:w-80 ${
          isCardHovered ? "scale-110" : "scale-100"
        }`}
      />

      {/* Interactive CSS 3D Cube Stage (perspective: 1100px) */}
      <div
        ref={buttonRef}
        id="interactive-tech-cube"
        role="button"
        tabIndex={0}
        aria-pressed={trackingActive}
        aria-label={
          trackingActive
            ? "Deactivate cube cursor tracking"
            : "Activate cube cursor tracking"
        }
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        className="cube-stage-perspective group relative flex h-[240px] w-[240px] cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-8 sm:h-[280px] sm:w-[280px] md:h-[310px] md:w-[310px]"
      >
        <div className="relative h-full w-full scale-[0.74] sm:scale-[0.88] lg:scale-100 [transform-style:preserve-3d]">
          {/* Outer cube: 224 × 224px (6 faces) */}
          <CubeGeometry ref={outerRef} size={224} variant="outer" />

          {/* Middle geometry: 144 × 144px (6 faces) */}
          <CubeGeometry ref={middleRef} size={144} variant="middle" />

          {/* Inner geometry: 74 × 74px (6 faces) */}
          <CubeGeometry ref={innerRef} size={74} variant="inner" />
        </div>
      </div>
    </div>
  );
}
