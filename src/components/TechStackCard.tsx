import { motion } from "framer-motion";
import { Layers, Sparkles } from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiPython,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiReact,
  SiFastapi,
  SiPostgresql,
  SiMongodb,
  SiTensorflow,
  SiScikitlearn,
  SiGooglegemini,
} from "react-icons/si";
import { TechCardGroup, TechSkillItem } from "../data/skills";

const SKILL_ICONS: Record<TechSkillItem["icon"], IconType> = {
  python: SiPython,
  javascript: SiJavascript,
  html: SiHtml5,
  css: SiCss,
  react: SiReact,
  fastapi: SiFastapi,
  postgresql: SiPostgresql,
  mongodb: SiMongodb,
  chromadb: Layers,
  tensorflow: SiTensorflow,
  scikitlearn: SiScikitlearn,
  gemini: SiGooglegemini,
};

interface TechStackCardProps {
  group: TechCardGroup;
  isHovered: boolean;
  onHoverChange: (id: string | null) => void;
  registerAnchor?: (id: string, el: HTMLSpanElement | null) => void;
}

export default function TechStackCard({
  group,
  isHovered,
  onHoverChange,
  registerAnchor,
}: TechStackCardProps) {
  return (
    <motion.div
      data-card={group.id}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      onMouseEnter={() => onHoverChange(group.id)}
      onMouseLeave={() => onHoverChange(null)}
      className="relative"
    >
      <div
        data-geo-tilt=""
        data-hovered={isHovered}
        className="liquid-glass relative rounded-[24px] p-5 hover:-translate-y-1 sm:p-6"
      >
        {/* Terminal Anchor Dot facing the Central Cube on Desktop */}
        <span
          ref={(el) => registerAnchor?.(group.id, el)}
          aria-hidden="true"
          style={{
            backgroundColor: "var(--tech-particle-color)",
            boxShadow: isHovered
              ? "0 0 10px 2px var(--tech-particle-color)"
              : "0 0 6px var(--tech-particle-color)",
          }}
          className={`hidden h-2 w-2 -translate-y-1/2 rounded-full transition-transform duration-300 lg:block ${
            isHovered ? "scale-125" : ""
          } ${
            group.side === "left"
              ? "absolute -right-[4.5px] top-1/2"
              : "absolute -left-[4.5px] top-1/2"
          }`}
        />

        {/* Category Title */}
        <h3
          style={{ color: "var(--tech-accent)" }}
          className="mb-4 font-mono text-xs font-bold uppercase tracking-[0.14em] transition-colors duration-300"
        >
          {group.title}
        </h3>

        {/* Technology Items */}
        <div
          className={`grid gap-3 ${
            group.columns === 2
              ? "grid-cols-1 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2"
              : "grid-cols-1"
          }`}
        >
          {group.items.map((item) => {
            const Icon = SKILL_ICONS[item.icon] ?? Sparkles;

            return (
              <div
                key={`${group.id}-${item.name}`}
                style={{
                  backgroundColor: "var(--tech-pill-bg)",
                  borderColor: "var(--tech-pill-border)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "var(--tech-pill-bg-hover)";
                  e.currentTarget.style.borderColor =
                    "var(--tech-pill-border-hover)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "var(--tech-pill-bg)";
                  e.currentTarget.style.borderColor =
                    "var(--tech-pill-border)";
                }}
                className="group/item flex items-center gap-3 rounded-xl border px-3 py-2.5 transition-all duration-200"
              >
                <span
                  style={{
                    background: "var(--tech-icon-bg)",
                    color: "var(--tech-icon-fg)",
                    boxShadow: "var(--tech-icon-shadow)",
                  }}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-200 group-hover/item:scale-105"
                >
                  <Icon size={17} aria-hidden="true" />
                </span>

                <span
                  style={{ color: "var(--tech-item-text)" }}
                  className="text-sm font-semibold tracking-tight transition-colors duration-300"
                >
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
}
