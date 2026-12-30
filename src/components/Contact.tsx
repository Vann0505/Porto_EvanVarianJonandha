import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
} from "lucide-react";
import SectionTitle from "./SectionTitle";
import { profile } from "../data/profile";
import { useTheme } from "../context/ThemeContext";

function PixelMailboxScene({
  isNight,
  flagUp,
}: {
  isNight: boolean;
  flagUp: boolean;
}) {
  return (
    <svg
      viewBox="0 0 88 52"
      className="h-full w-full pixel-art"
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art countryside post office cottage and village mailbox"
    >
      {/* Sky */}
      <rect
        x="0"
        y="0"
        width="88"
        height="36"
        fill={isNight ? "#162033" : "#A8D8F0"}
      />
      <rect
        x="0"
        y="24"
        width="88"
        height="14"
        fill={isNight ? "#22314A" : "#DCEFF7"}
      />

      {/* Stars or Sun + Cloud */}
      {isNight ? (
        <>
          <rect x="12" y="7" width="1" height="1" fill="#F3EBDD" />
          <rect x="26" y="12" width="1" height="1" fill="#E8C987" />
          <rect x="44" y="6" width="2" height="2" fill="#F3EBDD" />
          <rect x="72" y="8" width="5" height="5" fill="#F3EBDD" />
          <rect x="70" y="6" width="9" height="9" fill="#E8C987" opacity="0.18" />
        </>
      ) : (
        <>
          <rect x="70" y="7" width="6" height="6" fill="#F3D58A" />
          <rect x="10" y="9" width="12" height="3" fill="#FFFDF7" />
          <rect x="8" y="11" width="16" height="2" fill="#E9F4F9" />
        </>
      )}

      {/* Meadow & Path */}
      <rect
        x="0"
        y="34"
        width="88"
        height="18"
        fill={isNight ? "#24382E" : "#79A85B"}
      />
      <rect
        x="0"
        y="43"
        width="88"
        height="6"
        fill={isNight ? "#33303B" : "#C9A37B"}
      />

      {/* Village Post Cottage */}
      <rect
        x="12"
        y="14"
        width="30"
        height="4"
        fill={isNight ? "#4A3134" : "#B8533C"}
      />
      <rect
        x="9"
        y="18"
        width="36"
        height="4"
        fill={isNight ? "#3B2629" : "#9D422E"}
      />
      <rect
        x="12"
        y="22"
        width="30"
        height="15"
        fill={isNight ? "#2B364B" : "#FFF5DF"}
      />
      <rect
        x="18"
        y="27"
        width="6"
        height="10"
        fill={isNight ? "#3A2A22" : "#6D4C32"}
      />
      {/* Glowing Post Cottage Window */}
      <rect
        x="29"
        y="26"
        width="8"
        height="6"
        fill={isNight ? "#192233" : "#7C5A3E"}
      />
      <rect
        x="30"
        y="27"
        width="6"
        height="4"
        fill={isNight ? "#E8C987" : "#89C4E1"}
      />
      {/* Post Sign */}
      <rect x="16" y="23" width="10" height="3" fill="#8B6848" />
      <rect x="18" y="24" width="6" height="1" fill="#F3D58A" />

      {/* Wooden Fence */}
      {[46, 52, 58].map((fx) => (
        <g key={fx}>
          <rect
            x={fx}
            y="32"
            width="2"
            height="6"
            fill={isNight ? "#4E413B" : "#8B6848"}
          />
          <rect
            x={fx + 2}
            y="34"
            width="4"
            height="1"
            fill={isNight ? "#615149" : "#A7805B"}
          />
        </g>
      ))}

      {/* Foreground Countryside Mailbox */}
      <rect
        x="68"
        y="31"
        width="3"
        height="13"
        fill={isNight ? "#4E413B" : "#7C5A3E"}
      />
      <rect
        x="63"
        y="24"
        width="13"
        height="7"
        fill={isNight ? "#3E5673" : "#4E7896"}
      />
      <rect
        x="64"
        y="23"
        width="11"
        height="2"
        fill={isNight ? "#526E91" : "#6794B5"}
      />
      {/* White Envelope peeking or Interactive Red Mail Flag */}
      {flagUp ? (
        <>
          <rect x="71" y="18" width="1" height="7" fill="#D9534F" />
          <rect x="72" y="18" width="4" height="3" fill="#E35D52" />
          <rect x="65" y="26" width="5" height="3" fill="#FFF5DF" />
        </>
      ) : (
        <rect x="71" y="26" width="5" height="2" fill="#E35D52" />
      )}

      {/* Wildflowers */}
      <rect x="5" y="38" width="2" height="2" fill="#F3D58A" />
      <rect x="80" y="37" width="2" height="2" fill="#E07A68" />
    </svg>
  );
}

export default function Contact() {
  const { isNight } = useTheme();
  const [copied, setCopied] = useState(false);
  const [hovered, setHovered] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="valley-paper-bg border-t border-valley-border bg-valley-alt/70 px-5 py-20 sm:px-6 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          title="Let's Build Something Together"
          subtitle="Open to Software Engineering, Full-Stack Development, Backend Engineering, and AI Engineering internships and collaborative projects."
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.48 }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="journal-card overflow-hidden rounded-2xl border-2 border-valley-strong/60"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr]">
            {/* Left Pixel Post Office Illustration */}
            <div className="flex flex-col justify-between border-b border-valley-border bg-valley-inset lg:border-b-0 lg:border-r">
              <div className="flex items-center justify-between border-b border-valley-border px-5 py-3">
                <span className="font-pixel text-[10px] uppercase tracking-wider text-valley-ink">
                  Countryside Dispatch
                </span>
                <span className="font-mono text-xs text-valley-muted">
                  {copied ? "Letter Copied!" : "Mailbox Open"}
                </span>
              </div>

              <div className="aspect-[16/10] w-full overflow-hidden">
                <PixelMailboxScene
                  isNight={isNight}
                  flagUp={hovered || copied}
                />
              </div>

              <div className="border-t border-valley-border px-5 py-3.5">
                <p className="font-mono text-xs text-valley-muted">
                  Based in{" "}
                  <strong className="text-valley-ink">{profile.location}</strong>{" "}
                  • Available for remote &amp; Jakarta opportunities.
                </p>
              </div>
            </div>

            {/* Right Direct Contact Channels */}
            <div className="flex flex-col justify-between p-6 sm:p-8">
              <div>
                <h3 className="font-display text-2xl font-bold text-valley-ink">
                  Send a Note to {profile.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-valley-muted">
                  Whether you are a recruiter looking for a Software Engineering
                  or Full-Stack Development intern, or a developer interested in
                  building scalable web, backend, and AI-powered products
                  together, feel free to reach out below.
                </p>

                {/* Primary Email Box with One-Click Copy */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-valley-border bg-valley-inset p-4">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-valley-border bg-valley-surface text-valley-accent">
                      <Mail size={18} />
                    </span>
                    <div className="min-w-0">
                      <p className="font-pixel text-[9px] uppercase tracking-wider text-valley-soft">
                        Direct Email
                      </p>
                      <a
                        href={`mailto:${profile.email}`}
                        className="block truncate font-mono text-sm font-semibold text-valley-ink hover:underline"
                      >
                        {profile.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      id="contact-copy-email"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-valley-border bg-valley-surface px-3 py-2 font-mono text-xs font-medium text-valley-ink transition-colors hover:border-valley-strong"
                    >
                      {copied ? <Check size={13} /> : <Copy size={13} />}
                      <span>{copied ? "Copied" : "Copy"}</span>
                    </button>
                    <a
                      href={`mailto:${profile.email}`}
                      id="contact-send-email"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-valley-accent px-3.5 py-2 text-xs font-semibold text-valley-accent-fg transition-colors hover:bg-valley-accent-hover"
                    >
                      <span>Email Me</span>
                    </a>
                  </div>
                </div>

                {/* Social & Messaging Channels Grid */}
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-link-github"
                    className="group flex items-center justify-between rounded-xl border border-valley-border bg-valley-surface p-3.5 transition-all hover:border-valley-strong hover:bg-valley-inset"
                  >
                    <div className="flex items-center gap-2.5">
                      <Github size={17} className="text-valley-accent" />
                      <div>
                        <p className="text-xs font-bold text-valley-ink">
                          GitHub
                        </p>
                        <p className="font-mono text-[11px] text-valley-soft">
                          @Vann0505
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      size={13}
                      className="text-valley-soft transition-transform group-hover:translate-x-0.5"
                    />
                  </a>

                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-link-linkedin"
                    className="group flex items-center justify-between rounded-xl border border-valley-border bg-valley-surface p-3.5 transition-all hover:border-valley-strong hover:bg-valley-inset"
                  >
                    <div className="flex items-center gap-2.5">
                      <Linkedin size={17} className="text-valley-accent" />
                      <div>
                        <p className="text-xs font-bold text-valley-ink">
                          LinkedIn
                        </p>
                        <p className="font-mono text-[11px] text-valley-soft">
                          Connect
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      size={13}
                      className="text-valley-soft transition-transform group-hover:translate-x-0.5"
                    />
                  </a>

                  <a
                    href={profile.contact}
                    target="_blank"
                    rel="noreferrer"
                    id="contact-link-whatsapp"
                    className="group flex items-center justify-between rounded-xl border border-valley-border bg-valley-surface p-3.5 transition-all hover:border-valley-strong hover:bg-valley-inset"
                  >
                    <div className="flex items-center gap-2.5">
                      <MessageCircle size={17} className="text-valley-accent" />
                      <div>
                        <p className="text-xs font-bold text-valley-ink">
                          WhatsApp
                        </p>
                        <p className="font-mono text-[11px] text-valley-soft">
                          {profile.phoneDisplay}
                        </p>
                      </div>
                    </div>
                    <ExternalLink
                      size={13}
                      className="text-valley-soft transition-transform group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </div>

              {/* Bottom Recruiter Resume Bar */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-valley-border pt-5">
                <span className="font-mono text-xs text-valley-muted">
                  Looking for a printable summary of my experience &amp; projects?
                </span>
                <a
                  href={profile.cvUrl}
                  download
                  id="contact-download-cv"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-valley-strong/70 bg-valley-surface px-4 py-2 text-xs font-semibold text-valley-ink transition-colors hover:border-valley-strong hover:bg-valley-inset"
                >
                  <Download size={14} />
                  <span>Download Full CV (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
