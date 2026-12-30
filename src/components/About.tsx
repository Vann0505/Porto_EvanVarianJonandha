import {
  PointerEvent as ReactPointerEvent,
  useEffect,
  useRef,
  useState,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { profile } from "../data/profile";
import { useTheme } from "../context/ThemeContext";
import ReliableImage from "./ReliableImage";

export default function About() {
  const { isNight } = useTheme();
  const [activePillar, setActivePillar] = useState<string>(
    profile.focusPillars[0].id
  );
  const year = new Date().getFullYear();

  const cardRef = useRef<HTMLDivElement>(null);
  const photoParallaxRef = useRef<HTMLDivElement>(null);
  const surfaceGlareRef = useRef<HTMLDivElement>(null);
  const photoGlareRef = useRef<HTMLDivElement>(null);
  const isNightRef = useRef(isNight);

  useEffect(() => {
    isNightRef.current = isNight;
  }, [isNight]);

  // Physics state kept in refs for zero-rerender 60fps animation
  const physicsRef = useRef({
    rafId: 0,
    prevTime: 0,
    hovered: false,
    enabled: false,
    target: {
      rotX: 0,
      rotY: 0,
      liftY: 0,
      scale: 1,
      imgX: 0,
      imgY: 0,
      imgScale: 1.06,
      glareX: 50,
      glareY: 50,
      glareAlpha: 0,
    },
    current: {
      rotX: 0,
      rotY: 0,
      liftY: 0,
      scale: 1,
      imgX: 0,
      imgY: 0,
      imgScale: 1.06,
      glareX: 50,
      glareY: 50,
      glareAlpha: 0,
    },
  });

  useEffect(() => {
    const canHoverQuery = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const updateCapability = () => {
      physicsRef.current.enabled =
        canHoverQuery.matches && !reducedMotionQuery.matches;

      if (!physicsRef.current.enabled) {
        if (physicsRef.current.rafId) {
          window.cancelAnimationFrame(physicsRef.current.rafId);
          physicsRef.current.rafId = 0;
        }
        if (cardRef.current) {
          cardRef.current.style.transform = "";
          cardRef.current.removeAttribute("data-tilting");
        }
        if (photoParallaxRef.current) {
          photoParallaxRef.current.style.transform = "scale(1.02)";
        }
        if (surfaceGlareRef.current) {
          surfaceGlareRef.current.style.opacity = "0";
        }
        if (photoGlareRef.current) {
          photoGlareRef.current.style.opacity = "0";
        }
      }
    };

    updateCapability();
    canHoverQuery.addEventListener("change", updateCapability);
    reducedMotionQuery.addEventListener("change", updateCapability);

    return () => {
      canHoverQuery.removeEventListener("change", updateCapability);
      reducedMotionQuery.removeEventListener("change", updateCapability);
      if (physicsRef.current.rafId) {
        window.cancelAnimationFrame(physicsRef.current.rafId);
        physicsRef.current.rafId = 0;
      }
    };
  }, []);

  const startAnimationLoop = () => {
    const state = physicsRef.current;
    if (state.rafId || !state.enabled) return;

    state.prevTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - state.prevTime) / 1000, 0.05);
      state.prevTime = now;

      // Responsive damping while tracking; smooth physical settle on mouse leave
      const factor = state.hovered
        ? 1 - Math.pow(0.0005, dt)
        : 1 - Math.pow(0.0022, dt);

      const { current, target } = state;
      current.rotX += (target.rotX - current.rotX) * factor;
      current.rotY += (target.rotY - current.rotY) * factor;
      current.liftY += (target.liftY - current.liftY) * factor;
      current.scale += (target.scale - current.scale) * factor;
      current.imgX += (target.imgX - current.imgX) * factor;
      current.imgY += (target.imgY - current.imgY) * factor;
      current.imgScale += (target.imgScale - current.imgScale) * factor;
      current.glareX += (target.glareX - current.glareX) * factor;
      current.glareY += (target.glareY - current.glareY) * factor;
      current.glareAlpha += (target.glareAlpha - current.glareAlpha) * factor;

      if (cardRef.current) {
        cardRef.current.style.transform = `translate3d(0px, ${current.liftY.toFixed(
          2
        )}px, 0px) rotateX(${current.rotX.toFixed(
          2
        )}deg) rotateY(${current.rotY.toFixed(
          2
        )}deg) scale3d(${current.scale.toFixed(4)}, ${current.scale.toFixed(
          4
        )}, 1)`;
      }

      if (photoParallaxRef.current) {
        photoParallaxRef.current.style.transform = `translate3d(${current.imgX.toFixed(
          2
        )}px, ${current.imgY.toFixed(2)}px, 0px) scale(${current.imgScale.toFixed(
          4
        )})`;
      }

      const gx = current.glareX.toFixed(1);
      const gy = current.glareY.toFixed(1);

      if (surfaceGlareRef.current) {
        surfaceGlareRef.current.style.opacity = current.glareAlpha.toFixed(3);
        surfaceGlareRef.current.style.background = isNightRef.current
          ? `radial-gradient(310px circle at ${gx}% ${gy}%, rgba(255, 246, 224, 0.16) 0%, rgba(232, 201, 135, 0.07) 38%, transparent 72%)`
          : `radial-gradient(310px circle at ${gx}% ${gy}%, rgba(255, 255, 255, 0.62) 0%, rgba(243, 213, 138, 0.18) 40%, transparent 72%)`;
      }

      if (photoGlareRef.current) {
        photoGlareRef.current.style.opacity = current.glareAlpha.toFixed(3);
        const reflectX = (100 - current.glareX * 0.65).toFixed(1);
        const reflectY = (current.glareY * 0.75).toFixed(1);
        photoGlareRef.current.style.background = `radial-gradient(220px circle at ${reflectX}% ${reflectY}%, rgba(255, 255, 255, 0.24) 0%, rgba(255, 248, 230, 0.07) 42%, transparent 70%)`;
      }

      const isSettled =
        !state.hovered &&
        Math.abs(current.rotX) < 0.02 &&
        Math.abs(current.rotY) < 0.02 &&
        Math.abs(current.liftY) < 0.04 &&
        Math.abs(current.imgX) < 0.04 &&
        Math.abs(current.imgY) < 0.04 &&
        current.glareAlpha < 0.01;

      if (isSettled) {
        current.rotX = 0;
        current.rotY = 0;
        current.liftY = 0;
        current.scale = 1;
        current.imgX = 0;
        current.imgY = 0;
        current.imgScale = 1.06;
        current.glareAlpha = 0;

        if (cardRef.current) {
          cardRef.current.style.transform =
            "translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
          cardRef.current.removeAttribute("data-tilting");
        }
        if (photoParallaxRef.current) {
          photoParallaxRef.current.style.transform =
            "translate3d(0px, 0px, 0px) scale(1.06)";
        }
        if (surfaceGlareRef.current) {
          surfaceGlareRef.current.style.opacity = "0";
        }
        if (photoGlareRef.current) {
          photoGlareRef.current.style.opacity = "0";
        }

        state.rafId = 0;
        return;
      }

      state.rafId = window.requestAnimationFrame(step);
    };

    state.rafId = window.requestAnimationFrame(step);
  };

  const updatePointerTargets = (clientX: number, clientY: number) => {
    const cardEl = cardRef.current;
    const state = physicsRef.current;
    if (!cardEl || !state.enabled) return;

    const rect = cardEl.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const relX = (clientX - rect.left) / rect.width;
    const relY = (clientY - rect.top) / rect.height;

    // Normalized [-1, 1] relative to card center
    const nx = Math.max(-1, Math.min(1, (relX - 0.5) * 2));
    const ny = Math.max(-1, Math.min(1, (relY - 0.5) * 2));

    // Subtle physical 3D tilt (max ±8.5deg X, ±9.5deg Y) & slight lift
    state.target.rotX = -ny * 8.5;
    state.target.rotY = nx * 9.5;
    state.target.liftY = -6;
    state.target.scale = 1.018;

    // Subtle inner portrait depth parallax (max ±7.5px)
    state.target.imgX = -nx * 7.5;
    state.target.imgY = -ny * 7.5;
    state.target.imgScale = 1.088;

    // Cursor-following specular highlight position (%)
    state.target.glareX = Math.max(0, Math.min(100, relX * 100));
    state.target.glareY = Math.max(0, Math.min(100, relY * 100));
    state.target.glareAlpha = 1;
  };

  const handleCardPointerEnter = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const state = physicsRef.current;
    if (!state.enabled) return;

    state.hovered = true;
    cardRef.current?.setAttribute("data-tilting", "true");
    updatePointerTargets(e.clientX, e.clientY);
    startAnimationLoop();
  };

  const handleCardPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const state = physicsRef.current;
    if (!state.enabled) return;

    if (!state.hovered) {
      state.hovered = true;
      cardRef.current?.setAttribute("data-tilting", "true");
    }
    updatePointerTargets(e.clientX, e.clientY);
    startAnimationLoop();
  };

  const handleCardPointerLeave = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType && e.pointerType !== "mouse") return;
    const state = physicsRef.current;
    if (!state.enabled) return;

    state.hovered = false;
    state.target.rotX = 0;
    state.target.rotY = 0;
    state.target.liftY = 0;
    state.target.scale = 1;
    state.target.imgX = 0;
    state.target.imgY = 0;
    state.target.imgScale = 1.06;
    state.target.glareAlpha = 0;
    startAnimationLoop();
  };

  return (
    <section id="about" className="relative px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.35fr_0.75fr] lg:gap-16">
          {/* LEFT COLUMN — Open Editorial Typography + Hover-Triggered Divider Rows (Reference 2) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.48 }}
          >
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-valley-ink sm:text-5xl">
              Hello, I'm {profile.name}
            </h2>

            <div className="mt-6 space-y-4">
              {profile.about.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-[1.8] text-valley-muted sm:text-[17px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Minimal Horizontal-Line Focus Rows — Expand immediately on Hover! */}
            <div className="mt-10 border-t border-valley-border">
              {profile.focusPillars.map((pillar) => {
                const expanded = activePillar === pillar.id;

                return (
                  <div
                    key={pillar.id}
                    onMouseEnter={() => setActivePillar(pillar.id)}
                    className="border-b border-valley-border transition-colors"
                  >
                    <button
                      type="button"
                      id={`about-pillar-${pillar.id}`}
                      onFocus={() => setActivePillar(pillar.id)}
                      onClick={() =>
                        setActivePillar(expanded ? "" : pillar.id)
                      }
                      aria-expanded={expanded}
                      className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    >
                      <h3
                        className={`font-display text-lg font-bold transition-colors duration-200 sm:text-xl ${
                          expanded
                            ? "text-valley-accent"
                            : "text-valley-ink hover:text-valley-accent"
                        }`}
                      >
                        {pillar.title}
                      </h3>

                      <span
                        aria-hidden="true"
                        className={`font-mono text-lg font-semibold leading-none transition-transform duration-200 ${
                          expanded
                            ? "rotate-45 text-valley-accent"
                            : "text-valley-soft"
                        }`}
                      >
                        +
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.24,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-6 text-sm leading-relaxed text-valley-muted sm:text-base">
                            {pillar.summary}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT COLUMN — Interactive 3D Physical ID Badge Card */}
          <motion.aside
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.52, delay: 0.08 }}
            className="mx-auto w-full max-w-[340px]"
          >
            <div
              id="about-profile-tilt-stage"
              onPointerEnter={handleCardPointerEnter}
              onPointerMove={handleCardPointerMove}
              onPointerLeave={handleCardPointerLeave}
              style={{ perspective: "1100px" }}
              className="w-full"
            >
              <div
                ref={cardRef}
                id="about-profile-card"
                style={{
                  transformStyle: "preserve-3d",
                  transition:
                    "background-color 0.45s ease, border-color 0.35s ease, box-shadow 0.35s ease",
                }}
                className="journal-card relative overflow-hidden rounded-[28px] border-2 border-valley-border p-5 shadow-valley will-change-transform"
              >
                {/* Cursor-Following Specular Foil / Ambient Light Reflection */}
                <div
                  ref={surfaceGlareRef}
                  aria-hidden="true"
                  style={{ opacity: 0 }}
                  className="pointer-events-none absolute inset-0 z-20 rounded-[26px]"
                />

                {/* Top Lanyard Slot Notch */}
                <div
                  aria-hidden="true"
                  className="relative z-10 mx-auto mb-4 h-1.5 w-14 rounded-full border border-valley-border bg-valley-inset"
                />

                {/* Badge Header Row */}
                <div className="relative z-10 mb-4 flex items-center justify-between">
                  <span className="rounded-[6px] border border-valley-accent px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-valley-accent">
                    {profile.logoInitials} • BINUS
                  </span>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-valley-soft">
                    PROFILE
                  </span>
                </div>

                {/* Square Rounded Portrait Frame with Subtle Inner Parallax & Glass Reflection */}
                <div className="relative z-10 aspect-square w-full overflow-hidden rounded-2xl border border-valley-border bg-valley-inset">
                  <div
                    ref={photoParallaxRef}
                    style={{
                      transform: "translate3d(0px, 0px, 0px) scale(1.06)",
                    }}
                    className="h-full w-full will-change-transform"
                  >
                    <ReliableImage
                      src={profile.avatar}
                      alt={`${profile.name} — ${profile.role}`}
                      draggable={false}
                      className="h-full w-full select-none object-cover object-[center_40%]"
                    />
                  </div>

                  {/* Subtle Laminated Glass Reflection & Soft Inner Edge Ring */}
                  <div
                    ref={photoGlareRef}
                    aria-hidden="true"
                    style={{ opacity: 0 }}
                    className="pointer-events-none absolute inset-0 z-10"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 rounded-2xl ring-1 ring-inset ring-black/10"
                  />
                </div>

                {/* Name & Accent Role */}
                <div className="relative z-10 mt-5">
                  <h3 className="font-display text-lg font-bold tracking-tight text-valley-ink">
                    {profile.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-valley-accent sm:text-[13px]">
                    {profile.role}
                  </p>
                </div>

                {/* Bottom ID Footer with Barcode Detail */}
                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-valley-border/70 pt-3.5">
                  <span className="font-mono text-[11px] text-valley-soft">
                    © {year} {profile.logoInitials}
                  </span>

                  {/* Crisp Decorative Barcode matching Reference 2 */}
                  <svg
                    viewBox="0 0 54 14"
                    className="h-3.5 w-14 text-valley-soft opacity-75"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <rect x="0" y="0" width="1.5" height="14" />
                    <rect x="3.5" y="0" width="1" height="14" />
                    <rect x="6.5" y="0" width="2.5" height="14" />
                    <rect x="11" y="0" width="1" height="14" />
                    <rect x="14" y="0" width="2" height="14" />
                    <rect x="18" y="0" width="1" height="14" />
                    <rect x="21" y="0" width="3" height="14" />
                    <rect x="26" y="0" width="1.5" height="14" />
                    <rect x="29.5" y="0" width="1" height="14" />
                    <rect x="32.5" y="0" width="2" height="14" />
                    <rect x="36.5" y="0" width="1" height="14" />
                    <rect x="39.5" y="0" width="2.5" height="14" />
                    <rect x="44" y="0" width="1.5" height="14" />
                    <rect x="47.5" y="0" width="1" height="14" />
                    <rect x="50.5" y="0" width="2.5" height="14" />
                  </svg>
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
