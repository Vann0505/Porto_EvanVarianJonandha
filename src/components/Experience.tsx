import { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, Check, MapPin, Users, Compass } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { organizationalExperiences } from "../data/experience";

type FilterTab = "All" | "Organizational" | "Project & Research Leadership";

export default function Experience() {
  const [filter, setFilter] = useState<FilterTab>("All");

  const entries =
    filter === "All"
      ? organizationalExperiences
      : organizationalExperiences.filter((item) => item.category === filter);

  return (
    <section
      id="experience"
      className="valley-paper-bg border-y border-valley-border bg-valley-alt/65 px-5 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="04 • Village Quest Log"
            title="Experience, Organizations & Leadership"
            subtitle="Organizational roles at HIMTI BINUS University alongside technical research and entrepreneurship leadership."
          />

          <div className="mb-10 flex flex-wrap gap-2 md:mb-12">
            {(
              [
                "All",
                "Organizational",
                "Project & Research Leadership",
              ] as FilterTab[]
            ).map(
              (tab) => {
                const active = filter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-medium transition-all ${
                      active
                        ? "border-valley-accent bg-valley-accent text-valley-accent-fg"
                        : "border-valley-border bg-valley-surface text-valley-muted hover:border-valley-strong hover:text-valley-ink"
                    }`}
                  >
                    {tab}
                  </button>
                );
              }
            )}
          </div>
        </div>

        {/* Quest Log Timeline */}
        <div className="relative space-y-5 before:absolute before:bottom-4 before:left-4 before:top-4 before:w-[2px] before:bg-valley-border sm:before:left-6">
          {entries.map((entry, idx) => (
            <motion.article
              key={entry.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.04 }}
              className="relative pl-11 sm:pl-16"
            >
              {/* Pixel Quest Marker Node */}
              <span
                aria-hidden="true"
                className="absolute left-1.5 top-6 flex h-6 w-6 items-center justify-center rounded-md border-2 border-valley-strong bg-valley-surface text-valley-accent sm:left-3.5"
              >
                {entry.category === "Organizational" ? (
                  <Users size={12} />
                ) : (
                  <Compass size={12} />
                )}
              </span>

              <div className="journal-card rounded-2xl p-5 sm:p-7">
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-valley-border pb-4">
                  <div>
                    <span
                      style={{
                        backgroundColor: "var(--badge-bg)",
                        color: "var(--badge-text)",
                        borderColor: "var(--badge-border)",
                      }}
                      className="inline-block rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium"
                    >
                      {entry.category}
                    </span>
                    <h3 className="mt-2 font-display text-lg font-bold text-valley-ink sm:text-xl">
                      {entry.role}
                    </h3>
                    <p className="mt-0.5 text-sm font-semibold text-valley-muted">
                      {entry.organization}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1 text-xs text-valley-soft sm:items-end">
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <Calendar size={13} />
                      {entry.period}
                    </span>
                    {entry.location && (
                      <span className="inline-flex items-center gap-1.5 font-mono">
                        <MapPin size={13} />
                        {entry.location}
                      </span>
                    )}
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {entry.highlights.map((bullet, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-valley-muted"
                    >
                      <Check
                        size={15}
                        className="mt-1 shrink-0 text-valley-accent"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
