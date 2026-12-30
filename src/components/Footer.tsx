import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/profile";
import { useTheme } from "../context/ThemeContext";

export default function Footer() {
  const year = new Date().getFullYear();
  const { isNight } = useTheme();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-valley-border bg-valley-bg px-5 py-10 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-valley-ink">
              {profile.name}
            </span>
            <span className="font-mono text-xs text-valley-soft">
              • {isNight ? "Midnight Village" : "Countryside Valley"}
            </span>
          </div>
          <p className="text-xs text-valley-muted">
            © {year} {profile.name}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email Evan"
            className="rounded-xl border border-valley-border bg-valley-surface p-2 text-valley-muted transition-colors hover:border-valley-strong hover:text-valley-ink"
          >
            <Mail size={16} />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className="rounded-xl border border-valley-border bg-valley-surface p-2 text-valley-muted transition-colors hover:border-valley-strong hover:text-valley-ink"
          >
            <Github size={16} />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn profile"
            className="rounded-xl border border-valley-border bg-valley-surface p-2 text-valley-muted transition-colors hover:border-valley-strong hover:text-valley-ink"
          >
            <Linkedin size={16} />
          </a>
          <button
            type="button"
            id="footer-back-to-top"
            onClick={scrollToTop}
            aria-label="Return to top of page"
            className="inline-flex items-center gap-1.5 rounded-xl border border-valley-border bg-valley-inset px-3 py-2 font-mono text-xs font-medium text-valley-ink transition-colors hover:border-valley-strong"
          >
            <span>Top</span>
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}