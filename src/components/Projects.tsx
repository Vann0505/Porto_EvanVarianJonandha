import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";
import { projects, Project } from "../data/projects";
import { navigateTo } from "../utils/router";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Display top 4 flagship projects in the fanned showcase row (matching Reference 4)
  const featuredFour = projects.slice(0, 4);

  return (
    <section
      id="projects"
      className="valley-paper-bg border-y border-valley-border bg-valley-alt/65 px-5 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header Row: "Projects I've Done" + "See All Projects" Pill Button */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-70px" }}
          transition={{ duration: 0.45 }}
          className="mb-12 flex flex-wrap items-center justify-between gap-4 sm:mb-14"
        >
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-valley-ink sm:text-5xl">
            Projects I've Done
          </h2>

          <a
            href="/allProject"
            id="see-all-projects-btn"
            onClick={(e) => {
              e.preventDefault();
              navigateTo("/allProject");
            }}
            className="group inline-flex items-center gap-2 rounded-full border-2 border-valley-border bg-valley-surface px-6 py-2.5 text-sm font-semibold text-valley-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-valley-accent hover:bg-valley-elevated"
          >
            <span>See All Projects</span>
            <ArrowRight
              size={15}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
        </motion.div>

        {/* 4-Card Fanned Interactive Deck */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 lg:pb-4">
          {featuredFour.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              fanned
              onOpen={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
