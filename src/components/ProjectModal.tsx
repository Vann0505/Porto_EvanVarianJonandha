import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { Project, hasValidGithubUrl } from "../data/projects";
import ReliableImage from "./ReliableImage";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);

  useEffect(() => {
    setActiveImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  const images = project
    ? Array.from(
        new Set(
          project.images && project.images.length > 0
            ? project.images
            : [project.image]
        )
      )
    : [];

  const showGithub = hasValidGithubUrl(project?.github);

  const handlePrevImage = () => {
    setActiveImageIdx((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const handleNextImage = () => {
    setActiveImageIdx((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 px-3 py-5 backdrop-blur-sm sm:px-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.97 }}
            transition={{ duration: 0.24, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border-2 border-valley-strong bg-valley-surface shadow-2xl"
          >
            {/* Top Sticky Journal Header */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-valley-border bg-valley-surface px-5 py-4 sm:px-8">
              <div>
                <span className="font-pixel text-[10px] uppercase tracking-wider text-valley-muted">
                  Project Journal • {project.category}
                </span>
                <h3
                  id="project-modal-title"
                  className="mt-0.5 font-display text-xl font-bold text-valley-ink sm:text-2xl"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                id="project-modal-close"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-valley-border bg-valley-inset text-valley-ink transition-colors hover:border-valley-strong"
              >
                <X size={18} />
              </button>
            </div>

            {/* Modal Content Body */}
            <div className="p-5 sm:p-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.2fr_1fr] lg:items-start">
                {/* LEFT: Interactive Screenshot Gallery */}
                <div className="space-y-3">
                  <div className="relative overflow-hidden rounded-xl border border-valley-border bg-valley-inset">
                    <ReliableImage
                      src={images[activeImageIdx] ?? project.image}
                      alt={`${project.title} screenshot ${activeImageIdx + 1}`}
                      className="max-h-[420px] min-h-[220px] w-full bg-valley-inset object-contain"
                    />

                    {images.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={handlePrevImage}
                          aria-label="Previous screenshot"
                          className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full border border-valley-border bg-valley-surface p-2 text-valley-ink shadow-md transition-colors hover:border-valley-strong"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          onClick={handleNextImage}
                          aria-label="Next screenshot"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full border border-valley-border bg-valley-surface p-2 text-valley-ink shadow-md transition-colors hover:border-valley-strong"
                        >
                          <ChevronRight size={16} />
                        </button>
                        <span className="absolute bottom-2.5 right-2.5 rounded-md border border-valley-border bg-valley-surface px-2.5 py-0.5 font-mono text-[11px] text-valley-ink">
                          {activeImageIdx + 1} / {images.length}
                        </span>
                      </>
                    )}
                  </div>

                  {/* Clickable Filmstrip Thumbnails */}
                  {images.length > 1 && (
                    <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
                      {images.map((src, idx) => (
                        <button
                          key={src + idx}
                          type="button"
                          onClick={() => setActiveImageIdx(idx)}
                          aria-label={`Select screenshot ${idx + 1}`}
                          className={`aspect-video overflow-hidden rounded-lg border-2 transition-all ${
                            idx === activeImageIdx
                              ? "border-valley-accent ring-1 ring-valley-accent"
                              : "border-valley-border opacity-70 hover:opacity-100"
                          }`}
                        >
                          <ReliableImage
                            src={src}
                            alt={`${project.title} thumbnail ${idx + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Project Action Links under Gallery */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    {showGithub && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-valley-strong/70 bg-valley-inset px-4 py-2.5 text-xs font-semibold text-valley-ink transition-colors hover:border-valley-strong hover:bg-valley-elevated"
                      >
                        <Github size={15} />
                        <span>View Source on GitHub</span>
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-valley-accent px-4 py-2.5 text-xs font-semibold text-valley-accent-fg transition-colors hover:bg-valley-accent-hover"
                      >
                        <ExternalLink size={15} />
                        <span>Launch Live Demo</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* RIGHT: Project Overview & Tech Stack */}
                <div className="space-y-6">
                  <section>
                    <p className="mb-2 font-pixel text-[10px] uppercase tracking-wider text-valley-soft">
                      Overview
                    </p>
                    <p className="text-sm leading-relaxed text-valley-muted sm:text-[15px]">
                      {project.details}
                    </p>
                  </section>

                  <section>
                    <p className="mb-2.5 font-pixel text-[10px] uppercase tracking-wider text-valley-soft">
                      Technology Stack
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-valley-border bg-valley-inset px-2.5 py-1 font-mono text-xs font-medium text-valley-ink"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </section>

                  {project.features && project.features.length > 0 && (
                    <section className="border-t border-valley-border pt-5">
                      <p className="mb-3 font-pixel text-[10px] uppercase tracking-wider text-valley-soft">
                        Key Features
                      </p>
                      <div className="space-y-2.5">
                        {project.features.map((feature, index) => (
                          <div key={index} className="flex items-start gap-2.5">
                            <CheckCircle2
                              size={16}
                              className="mt-0.5 shrink-0 text-valley-accent"
                            />
                            <p className="text-xs leading-relaxed text-valley-muted">
                              {feature}
                            </p>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>

              {/* Technical Implementation Breakdown */}
              {project.implementation && project.implementation.length > 0 && (
                <section className="mt-8 border-t border-valley-border pt-7">
                  <div className="mb-5">
                    <p className="font-pixel text-[10px] uppercase tracking-wider text-valley-soft">
                      Architecture &amp; Engineering Notes
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-valley-ink">
                      Technical Implementation
                    </h4>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {project.implementation.map((item, index) => (
                      <div
                        key={index}
                        className="rounded-xl border border-valley-border bg-valley-inset/55 p-4"
                      >
                        <div className="mb-2 flex items-center gap-2.5">
                          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-valley-border bg-valley-surface font-mono text-xs font-semibold text-valley-accent">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <h5 className="font-display text-sm font-bold text-valley-ink">
                            {item.title}
                          </h5>
                        </div>
                        <p className="text-xs leading-relaxed text-valley-muted">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
