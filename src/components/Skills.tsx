import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import InteractiveCube from "./InteractiveCube";
import ConnectionLines from "./ConnectionLines";
import TechStackCard from "./TechStackCard";
import { techCardGroups } from "../data/skills";

export default function Skills() {
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cubeZoneRef = useRef<HTMLDivElement>(null);
  const cardAnchorsRef = useRef<Record<string, HTMLSpanElement | null>>({});

  const leftUpperCard = techCardGroups.find(
    (g) => g.position === "left-upper"
  )!;
  const leftLowerCard = techCardGroups.find(
    (g) => g.position === "left-lower"
  )!;
  const rightUpperCard = techCardGroups.find(
    (g) => g.position === "right-upper"
  )!;

  // Subtle geometric 3D tilt for elements marked with [data-geo-tilt]
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReducedMotion || isCoarsePointer) return;

    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };
    let rafId = 0;

    const onMouseMove = (e: MouseEvent) => {
      const rect = sectionEl.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;

      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      targetPointer.x = Math.max(-1, Math.min(1, nx));
      targetPointer.y = Math.max(-1, Math.min(1, ny));
    };

    const onMouseLeave = () => {
      targetPointer.x = 0;
      targetPointer.y = 0;
    };

    const updateTilt = () => {
      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.08;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.08;

      const tiltNodes =
        sectionEl.querySelectorAll<HTMLElement>("[data-geo-tilt]");
      const rx = (-currentPointer.y * 2.6).toFixed(2);
      const ry = (currentPointer.x * 3.0).toFixed(2);

      tiltNodes.forEach((node) => {
        const isHovered = node.getAttribute("data-hovered") === "true";
        const lift = isHovered ? -4 : 0;
        node.style.transform = `translate3d(0, ${lift}px, 0) rotateX(${rx}deg) rotateY(${ry}deg)`;
      });

      rafId = window.requestAnimationFrame(updateTilt);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    sectionEl.addEventListener("mouseleave", onMouseLeave);
    rafId = window.requestAnimationFrame(updateTilt);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      sectionEl.removeEventListener("mouseleave", onMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="skills"
      data-section="stack"
      style={{ backgroundColor: "var(--tech-section-bg)" }}
      className="cube-scene-perspective relative border-t border-valley-border px-5 py-20 transition-colors duration-500 sm:px-6 sm:py-28"
    >
      {/* Anchor alias for #stack */}
      <div id="stack" className="pointer-events-none absolute -top-20" />

      <div className="mx-auto max-w-[1360px]">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.48, ease: "easeOut" }}
          className="mb-10 max-w-2xl sm:mb-12"
        >
          <h2
            style={{ color: "var(--tech-title)" }}
            className="font-display text-3xl font-extrabold tracking-tight transition-colors duration-300 sm:text-5xl"
          >
            Tech Stack &amp; Tools
          </h2>
          <p
            style={{ color: "var(--tech-subtitle)" }}
            className="mt-3 text-sm leading-relaxed transition-colors duration-300 sm:text-base"
          >
            Core technologies, backend frameworks, databases, and machine
            learning tools powering my applications.
          </p>
        </motion.div>

        {/* Single Unified Responsive Constellation Stage (zero duplicate DOM / zero duplicate rAF loops) */}
        <div
          ref={stageRef}
          className="relative grid grid-cols-1 gap-6 md:grid-cols-2 lg:min-h-[640px] lg:grid-cols-[minmax(260px,340px)_1fr_minmax(290px,400px)] lg:grid-rows-2 xl:min-h-[680px]"
        >
          {/* Animated Curved SVG Connections & Ambient Canvas (behind cube & cards) */}
          <ConnectionLines
            groups={techCardGroups}
            hoveredCardId={hoveredCardId}
            stageRef={stageRef}
            cubeZoneRef={cubeZoneRef}
            cardAnchorsRef={cardAnchorsRef}
          />

          {/* Center Interactive 3-Layer CSS 3D Cube (Top on Mobile/Tablet, Center on Desktop) */}
          <div className="relative z-10 order-1 flex items-center justify-center py-2 md:col-span-2 lg:order-none lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:py-0">
            <div
              ref={cubeZoneRef}
              className="flex h-[280px] w-[280px] items-center justify-center sm:h-[320px] sm:w-[320px]"
            >
              <InteractiveCube isCardHovered={hoveredCardId !== null} />
            </div>
          </div>

          {/* Card 1: Left-Upper (Frontend & Web) */}
          <div className="relative z-10 order-2 lg:order-none lg:col-start-1 lg:row-start-1 lg:self-start lg:pt-4">
            <TechStackCard
              group={leftUpperCard}
              isHovered={hoveredCardId === leftUpperCard.id}
              onHoverChange={setHoveredCardId}
              registerAnchor={(id, el) => {
                cardAnchorsRef.current[id] = el;
              }}
            />
          </div>

          {/* Card 2: Right-Upper (Backend & Database) */}
          <div className="relative z-10 order-3 lg:order-none lg:col-start-3 lg:row-span-2 lg:row-start-1 lg:self-start lg:pt-12 xl:pt-16">
            <TechStackCard
              group={rightUpperCard}
              isHovered={hoveredCardId === rightUpperCard.id}
              onHoverChange={setHoveredCardId}
              registerAnchor={(id, el) => {
                cardAnchorsRef.current[id] = el;
              }}
            />
          </div>

          {/* Card 3: Left-Lower (AI / Machine Learning) */}
          <div className="relative z-10 order-4 md:col-span-2 lg:order-none lg:col-span-1 lg:col-start-1 lg:row-start-2 lg:self-end lg:pb-4">
            <TechStackCard
              group={leftLowerCard}
              isHovered={hoveredCardId === leftLowerCard.id}
              onHoverChange={setHoveredCardId}
              registerAnchor={(id, el) => {
                cardAnchorsRef.current[id] = el;
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
