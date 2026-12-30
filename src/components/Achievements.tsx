import { motion } from "framer-motion";
import { Award } from "lucide-react";
import SectionTitle from "./SectionTitle";
import { achievementsData } from "../data/experience";

function PixelBadgeIcon({ type }: { type: string }) {
  if (type === "Recognition") {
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

export default function Achievements() {
  return (
    <section id="achievements" className="px-5 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          eyebrow="05 • Collection Book"
          title="Leadership & Research Milestones"
          subtitle="Selected organizational partnerships, project leadership distinctions, and research milestones."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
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
      </div>
    </section>
  );
}
