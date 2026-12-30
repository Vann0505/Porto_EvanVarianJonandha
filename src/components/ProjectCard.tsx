import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Project } from "../data/projects";
import ReliableImage from "./ReliableImage";
import { useTheme } from "../context/ThemeContext";

interface ProjectCardProps {
  project: Project;
  index: number;
  fanned?: boolean;
  onOpen: (project: Project) => void;
}

const FAN_PRESETS = [
  { rotate: -2.3, y: 4 },
  { rotate: 1.8, y: 14 },
  { rotate: -1.4, y: 2 },
  { rotate: 2.2, y: 10 },
];

export default function ProjectCard({
  project,
  index,
  fanned = false,
  onOpen,
}: ProjectCardProps) {
  const { isNight } = useTheme();
  const [hovered, setHovered] = useState(false);

  const orderLabel = String(index + 1).padStart(2, "0");
  const preset = FAN_PRESETS[index % FAN_PRESETS.length];

  // Show up to 2 concise pills + "+N" count badge so pills fit cleanly like Reference 4
  const visibleTags = project.technologies.slice(0, 2);
  const extraCount = Math.max(0, project.technologies.length - visibleTags.length);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.24) }}
      className={`relative ${hovered ? "z-30" : "z-10"}`}
    >
      <motion.button
        type="button"
        id={`project-open-${project.id}`}
        onClick={() => onOpen(project)}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        animate={
          fanned
            ? {
                rotate: hovered ? 0 : preset.rotate,
                y: hovered ? -14 : preset.y,
                scale: hovered ? 1.035 : 1,
              }
            : {
                rotate: hovered ? (index % 2 === 0 ? -0.8 : 0.8) : 0,
                y: hovered ? -10 : 0,
                scale: hovered ? 1.025 : 1,
              }
        }
        transition={{
          type: "spring",
          stiffness: 310,
          damping: 22,
        }}
        aria-label={`Open details for ${project.title}`}
        className={`group flex h-full w-full flex-col overflow-hidden rounded-[24px] border-2 bg-valley-surface text-left transition-colors duration-300 focus-visible:outline-none ${
          hovered
            ? "border-valley-accent shadow-valley-hover"
            : "border-valley-border shadow-valley"
        }`}
      >
        {/* Top Bar: PROJECT 01 | Open detail */}
        <div className="flex w-full items-center justify-between px-5 py-3.5">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-valley-accent">
            PROJECT {orderLabel}
          </span>

          <span className="inline-flex items-center gap-1 text-xs font-medium text-valley-muted transition-colors duration-200 group-hover:text-valley-ink">
            <span>Open detail</span>
            <ArrowUpRight
              size={13}
              className="opacity-0 -translate-x-1 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
            />
          </span>
        </div>

        {/* Full-Bleed Preview Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-y border-valley-border bg-valley-inset">
          <ReliableImage
            src={project.image}
            alt={`${project.title} preview`}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>

        {/* Bottom Content Area */}
        <div className="flex flex-1 flex-col justify-between p-5">
          <div>
            <h3 className="line-clamp-1 font-display text-lg font-bold tracking-tight text-valley-ink transition-colors group-hover:text-valley-accent">
              {project.title}
            </h3>

            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-valley-muted sm:text-[13px]">
              {project.description}
            </p>
          </div>

          {/* Warm Pill Tags + "+N" Count Badge (Reference 4) */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-1">
            {visibleTags.map((tech) => (
              <span
                key={tech}
                style={{
                  backgroundColor: isNight ? "#C69A45" : "#F3D58A",
                  color: "#151D19",
                  borderColor: isNight
                    ? "rgba(243, 235, 221, 0.2)"
                    : "rgba(139, 104, 72, 0.35)",
                }}
                className="max-w-[132px] truncate rounded-full border px-3 py-1 text-[11px] font-bold leading-none"
              >
                {tech}
              </span>
            ))}

            {extraCount > 0 && (
              <span className="inline-flex h-6 min-w-[26px] items-center justify-center rounded-full border border-valley-border bg-valley-inset px-2 font-mono text-[11px] font-bold text-valley-accent">
                +{extraCount}
              </span>
            )}
          </div>
        </div>
      </motion.button>
    </motion.article>
  );
}
