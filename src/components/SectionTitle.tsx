import { motion } from "framer-motion";

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = "left",
}: SectionTitleProps) {
  const centered = align === "center";

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.48, ease: "easeOut" }}
      className={`mb-10 sm:mb-12 ${centered ? "mx-auto max-w-2xl text-center" : ""}`}
    >
      {eyebrow && (
        <div
          className={`mb-2.5 flex items-center gap-2 ${
            centered ? "justify-center" : ""
          }`}
        >
          <svg
            viewBox="0 0 8 8"
            className="h-3 w-3 pixel-art"
            shapeRendering="crispEdges"
            aria-hidden="true"
          >
            <rect x="2" y="0" width="4" height="2" fill="var(--accent-primary)" />
            <rect x="0" y="2" width="8" height="4" fill="var(--accent-primary)" />
            <rect x="2" y="6" width="4" height="2" fill="var(--accent-primary)" />
          </svg>
          <span className="font-pixel text-[10px] uppercase tracking-[0.18em] text-valley-muted">
            {eyebrow}
          </span>
        </div>
      )}

      <h2 className="font-display text-3xl font-bold tracking-tight text-valley-ink sm:text-4xl">
        {title}
      </h2>

      {subtitle && (
        <p
          className={`mt-3.5 max-w-2xl text-sm leading-relaxed text-valley-muted sm:text-base ${
            centered ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
