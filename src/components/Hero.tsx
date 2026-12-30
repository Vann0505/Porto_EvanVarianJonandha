import { motion } from "framer-motion";
import { ArrowDownRight, FolderGit2 } from "lucide-react";
import CountrysideScene from "./CountrysideScene";
import { profile } from "../data/profile";
import { useTheme } from "../context/ThemeContext";

export default function Hero() {
  const { isNight } = useTheme();

  const scrollToSection = (selector: string) => {
    document.querySelector(selector)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28"
    >
      {/* Full-Screen Layered Pixel Countryside Environment */}
      <CountrysideScene />

      {/* Subtle top atmospheric vignette for crisp typography contrast without hiding scenery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[62%]"
        style={{
          background: isNight
            ? "linear-gradient(180deg, rgba(16,24,39,0.72) 0%, rgba(16,24,39,0.34) 60%, rgba(16,24,39,0) 100%)"
            : "linear-gradient(180deg, rgba(255,248,232,0.62) 0%, rgba(255,248,232,0.22) 60%, rgba(255,248,232,0) 100%)",
        }}
      />

      {/* Centered Hero Typography positioned cleanly in the upper sky dome */}
      <div className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-5 pt-4 text-center sm:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <p className="font-pixel text-[10px] uppercase tracking-[0.2em] text-valley-muted sm:text-xs">
            {profile.role} • BINUS University
          </p>

          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-valley-ink sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
            {profile.name}
          </h1>

          <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-valley-muted sm:text-base md:text-lg">
            {profile.description}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
            <button
              type="button"
              id="hero-cta-explore"
              onClick={() => scrollToSection("#about")}
              className="group inline-flex items-center gap-2 rounded-full bg-valley-accent px-6 py-3 text-sm font-semibold text-valley-accent-fg shadow-pixel transition-all duration-200 hover:-translate-y-0.5 hover:bg-valley-accent-hover"
            >
              <span>Explore My Portfolio</span>
              <ArrowDownRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </button>

            <button
              type="button"
              id="hero-cta-projects"
              onClick={() => scrollToSection("#projects")}
              style={{ backgroundColor: "var(--nav-bg)" }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-valley-strong px-6 py-2.5 text-sm font-semibold text-valley-ink shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-valley-elevated"
            >
              <FolderGit2 size={16} />
              <span>View My Projects</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom subtle valley coordinate / scroll cue anchored below the village road */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.6 }}
        className="relative z-10 mx-auto mt-auto flex w-full max-w-6xl items-end justify-between px-6 pt-36 sm:pt-48"
      >
        <div
          style={{ backgroundColor: "var(--nav-bg)" }}
          className="hidden rounded-lg border border-valley-strong px-3.5 py-1.5 shadow-sm backdrop-blur-md sm:flex sm:items-center sm:gap-2"
        >
          <span
            className="inline-block h-2 w-2 bg-valley-accent"
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium text-valley-ink">
            {isNight
              ? "Midnight Village • Fireflies Active"
              : "Daylight Valley • Clear Skies"}
          </span>
        </div>

        <button
          type="button"
          id="hero-scroll-indicator"
          onClick={() => scrollToSection("#about")}
          aria-label="Scroll down to About Me"
          style={{ backgroundColor: "var(--nav-bg)" }}
          className="mx-auto rounded-full border border-valley-strong px-4 py-1.5 font-mono text-[11px] font-semibold text-valley-ink shadow-sm backdrop-blur-md transition-colors hover:bg-valley-elevated sm:mx-0"
        >
          Scroll to Enter Village ↓
        </button>
      </motion.div>
    </section>
  );
}
