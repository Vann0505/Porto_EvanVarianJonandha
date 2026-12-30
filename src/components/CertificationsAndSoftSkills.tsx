import { motion } from "framer-motion";
import {
  Brain,
  ClipboardCheck,
  ListTodo,
  MessageSquareText,
  UserCheck,
  Users,
} from "lucide-react";
import {
  certifications,
  softSkillsList,
  SoftSkillItem,
} from "../data/certifications";

const SOFT_SKILL_ICONS: Record<SoftSkillItem["icon"], typeof Brain> = {
  "problem-solving": Brain,
  communication: MessageSquareText,
  accountability: ClipboardCheck,
  collaboration: Users,
  "user-centric": UserCheck,
  agile: ListTodo,
};

export default function CertificationsAndSoftSkills() {
  const hasMultipleCerts = certifications.length > 1;

  return (
    <section
      id="certifications"
      className="border-t border-valley-border bg-valley-bg px-5 py-20 transition-colors duration-500 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-16 sm:space-y-20">
        {/* CERTIFICATIONS BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.48 }}
        >
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-valley-ink sm:text-4xl">
            Certifications
          </h2>

          <div
            className={`mt-8 grid gap-x-12 gap-y-2 ${
              hasMultipleCerts ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col justify-between gap-5 border-y border-valley-border py-6 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-5 sm:gap-7">
                  <span className="mt-1 shrink-0 font-mono text-xs font-bold tracking-wider text-valley-accent sm:text-sm">
                    {cert.year}
                  </span>

                  <div>
                    <h3 className="font-display text-base font-bold leading-snug text-valley-ink sm:text-lg">
                      {cert.title}
                    </h3>
                    <p className="mt-1.5 text-xs text-valley-muted sm:text-sm">
                      {cert.subtitle}
                    </p>
                  </div>
                </div>

                <div className="pl-11 sm:pl-0">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    id={`view-cert-${cert.id}`}
                    className="inline-flex shrink-0 items-center justify-center rounded-full border border-valley-border bg-valley-surface px-5 py-2.5 text-xs font-semibold text-valley-ink shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-valley-accent hover:bg-valley-elevated"
                  >
                    View Certificate
                  </a>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* SOFT SKILLS & MINDSET BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, delay: 0.06 }}
        >
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-valley-ink sm:text-4xl">
            Soft Skills &amp; Mindset
          </h2>

          <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-5">
            {softSkillsList.map((item) => {
              const Icon = SOFT_SKILL_ICONS[item.icon];
              return (
                <div
                  key={item.id}
                  className="group flex items-center gap-3.5"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-valley-border bg-valley-surface text-valley-accent shadow-sm transition-all duration-200 group-hover:scale-105 group-hover:border-valley-accent">
                    <Icon size={17} aria-hidden="true" />
                  </span>

                  <span className="text-sm font-medium text-valley-ink sm:text-[15px]">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
