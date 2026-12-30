import { motion } from "framer-motion";
import { Award, Calendar, GraduationCap, MapPin } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { achievementsData } from "../data/experience";
import { educationData } from "../data/education";

function PixelBadgeIcon({ type }: { type: string }) {
  if (type === "Academic Distinction") {
    return (
      <svg
        viewBox="0 0 12 12"
        className="h-6 w-6 pixel-art"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="5" y="1" width="2" height="2" fill="#E8C987" />
        <rect x="4" y="3" width="4" height="2" fill="#F3D58A" />
        <rect x="1" y="4" width="10" height="2" fill="#F3D58A" />
        <rect x="3" y="6" width="6" height="2" fill="#E5A93B" />
        <rect x="2" y="8" width="3" height="2" fill="#E5A93B" />
        <rect x="7" y="8" width="3" height="2" fill="#E5A93B" />
      </svg>
    );
  }
  if (type === "Leadership") {
    return (
      <svg
        viewBox="0 0 12 12"
        className="h-6 w-6 pixel-art"
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <rect x="3" y="1" width="6" height="5" fill="#E8C987" />
        <rect x="2" y="2" width="8" height="3" fill="#F3D58A" />
        <rect x="5" y="6" width="2" height="3" fill="#C98E32" />
        <rect x="3" y="9" width="6" height="2" fill="#8B6848" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 12 12"
      className="h-6 w-6 pixel-art"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="2" y="1" width="8" height="10" fill="#8B6848" />
      <rect x="3" y="2" width="6" height="8" fill="#FFF5DF" />
      <rect x="4" y="4" width="4" height="1" fill="#5C8D42" />
      <rect x="4" y="6" width="4" height="1" fill="#5C8D42" />
      <rect x="4" y="8" width="3" height="1" fill="#B8533C" />
    </svg>
  );
}

export default function EducationAndAchievements() {
  return (
    <div className="px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl space-y-24">
        {/* SECTION F: EDUCATION */}
        <section id="education">
          <SectionTitle
            eyebrow="05 • Academy Chronicle"
            title="Education"
            subtitle="Undergraduate Computer Science training with an academic focus on Intelligent Systems."
          />

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="journal-card overflow-hidden rounded-2xl border-2 border-valley-strong/50"
          >
            <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.4fr]">
              {/* Left Academy Crest Panel */}
              <div className="flex flex-col justify-between border-b border-valley-border bg-valley-inset p-6 sm:p-8 lg:border-b-0 lg:border-r">
                <div>
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border-2 border-valley-border bg-valley-surface text-valley-accent">
                    <GraduationCap size={24} />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-bold text-valley-ink sm:text-2xl">
                    {educationData.institution}
                  </h3>

                  <p className="mt-1 font-display text-base font-semibold text-valley-muted">
                    {educationData.degree}
                  </p>

                  <p className="mt-1 font-mono text-xs text-valley-accent">
                    {educationData.specialization}
                  </p>
                </div>

                <div className="mt-6 space-y-2 border-t border-valley-border pt-4 font-mono text-xs text-valley-muted">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-valley-accent" />
                    <span>{educationData.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={14} className="text-valley-accent" />
                    <span>{educationData.location}</span>
                  </div>
                  <div className="pt-2">
                    <span
                      style={{
                        backgroundColor: "var(--badge-bg)",
                        color: "var(--badge-text)",
                        borderColor: "var(--badge-border)",
                      }}
                      className="inline-block rounded-lg border px-3 py-1.5 font-mono text-xs font-bold"
                    >
                      Cumulative GPA: {educationData.gpa}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Highlights Panel */}
              <div className="flex flex-col justify-center p-6 sm:p-8">
                <p className="mb-4 font-pixel text-[10px] uppercase tracking-wider text-valley-soft">
                  Academic Highlights &amp; Coursework Focus
                </p>

                <ul className="space-y-3.5">
                  {educationData.highlights.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-relaxed text-valley-muted sm:text-[15px]"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 bg-valley-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-valley-border pt-5">
                  {[
                    "Software Engineering",
                    "Full-Stack Development",
                    "RESTful APIs (.NET 8 & FastAPI)",
                    "Relational Databases & ORM",
                    "RAG & LLM Integration",
                    "ETL & Data Pipelines",
                  ].map((course) => (
                    <span
                      key={course}
                      className="rounded-lg border border-valley-border bg-valley-inset px-2.5 py-1 font-mono text-xs text-valley-ink"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SECTION G: ACHIEVEMENTS & COLLECTION BOOK */}
        <section id="achievements">
          <SectionTitle
            eyebrow="06 • Collection Book"
            title="Academic Honors & Leadership Milestones"
            subtitle="Verified academic distinctions, national event partnerships, and research milestones documented across my university career."
          />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {achievementsData.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="journal-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-valley-border bg-valley-inset">
                      <PixelBadgeIcon type={item.badgeType} />
                    </div>
                    <span className="rounded-md border border-valley-border bg-valley-inset px-2.5 py-1 font-mono text-[11px] text-valley-muted">
                      {item.year}
                    </span>
                  </div>

                  <p className="mt-4 font-pixel text-[9px] uppercase tracking-wider text-valley-accent">
                    {item.badgeType}
                  </p>

                  <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-valley-ink sm:text-lg">
                    {item.title}
                  </h3>

                  <p className="mt-1 flex items-center gap-1.5 font-mono text-xs text-valley-soft">
                    <Award size={13} className="shrink-0 text-valley-accent" />
                    <span>{item.issuer}</span>
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-valley-muted">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
