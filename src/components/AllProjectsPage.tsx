import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Search } from "lucide-react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects, Project, ProjectCategory } from "../data/projects";
import { navigateTo } from "../utils/router";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Full-Stack & Backend",
  "AI & RAG Systems",
  "Data & ML Engineering",
];

export default function AllProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [query, setQuery] = useState("");

  const filtered = projects.filter((project) => {
    const matchesCategory =
      activeCategory === "All" || project.category === activeCategory;
    const q = query.trim().toLowerCase();
    if (!q) return matchesCategory;
    return (
      matchesCategory &&
      (project.title.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q)))
    );
  });

  return (
    <section className="valley-paper-bg min-h-[85vh] px-5 pb-24 pt-28 sm:px-6 sm:pt-32">
      <div className="mx-auto max-w-7xl">
        {/* Back Link + Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.42 }}
        >
          <a
            href="/"
            id="all-projects-back-home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("/");
            }}
            className="inline-flex items-center gap-2 rounded-full border border-valley-border bg-valley-surface px-4 py-1.5 font-mono text-xs font-semibold text-valley-muted transition-colors hover:border-valley-accent hover:text-valley-ink"
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolio</span>
          </a>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="font-pixel text-[10px] uppercase tracking-[0.18em] text-valley-accent">
                Complete Project Archive
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-valley-ink sm:text-5xl">
                All Projects I've Built
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-valley-muted sm:text-base">
                Explore all {projects.length} software engineering, full-stack
                web, Clean Architecture API, AI/RAG, and data engineering
                projects. Click any card to inspect screenshots and architecture
                notes.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full max-w-xs">
              <Search
                size={15}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-valley-soft"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search project or tech..."
                aria-label="Search projects by title or technology"
                className="w-full rounded-full border border-valley-border bg-valley-surface py-2.5 pl-9 pr-4 text-xs font-medium text-valley-ink placeholder:text-valley-soft focus:border-valley-accent focus:outline-none"
              />
            </div>
          </div>

          {/* Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-2 font-mono text-xs font-semibold transition-all ${
                    active
                      ? "border-valley-accent bg-valley-accent text-valley-accent-fg shadow-sm"
                      : "border-valley-border bg-valley-surface text-valley-muted hover:border-valley-strong hover:text-valley-ink"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Full Archive Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                fanned={false}
                onOpen={setSelectedProject}
              />
            ))}
          </div>
        ) : (
          <div className="journal-card mt-12 rounded-2xl p-10 text-center">
            <p className="font-display text-base font-bold text-valley-ink">
              No projects matched "{query}"
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              className="mt-4 rounded-full bg-valley-accent px-5 py-2 text-xs font-semibold text-valley-accent-fg"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
