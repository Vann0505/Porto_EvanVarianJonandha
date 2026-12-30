import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { profile } from "../data/profile";
import { isAllProjectsRoute, navigateTo, usePathname } from "../utils/router";

const NAV_LINKS = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const onAllProjects = isAllProjectsRoute(pathname);

  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      // Smooth hysteresis: full-width at top (y = 0), morphs smoothly into floating pill on scroll
      setIsScrolled((prev) => (prev ? y > 8 : y > 18));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy for active section indicator on homepage
  useEffect(() => {
    if (onAllProjects) {
      setActiveSection("projects");
      return;
    }

    const sectionIds = ["home", "about", "projects", "skills", "contact"];

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: "-32% 0px -52% 0px",
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [onAllProjects]);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    if (onAllProjects) {
      navigateTo("/", href === "#home" ? undefined : href);
      return;
    }
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      id="site-navbar-header"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center"
    >
      <nav
        id="primary-morphing-nav"
        aria-label="Primary navigation"
        data-scrolled={isScrolled ? "true" : "false"}
        className="morphing-navbar pointer-events-auto box-border flex items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] md:items-center"
      >
        {/* Left Column: Brand Logo with Pixel Cottage Emblem */}
        <a
          href="/"
          id="nav-brand-home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("#home");
          }}
          className="group inline-flex h-9 shrink-0 items-center gap-2.5 md:justify-self-start"
          aria-label="Return to homepage"
        >
          <span className="box-border flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-valley-border bg-valley-inset transition-transform duration-200 group-hover:scale-105">
            <svg
              viewBox="0 0 12 12"
              className="block h-5 w-5 shrink-0 pixel-art"
              shapeRendering="crispEdges"
              aria-hidden="true"
            >
              <rect x="4" y="1" width="4" height="2" fill="#B8533C" />
              <rect x="2" y="3" width="8" height="2" fill="#9D422E" />
              <rect x="1" y="5" width="10" height="1" fill="#8B6848" />
              <rect x="2" y="6" width="8" height="5" fill="#FFF5DF" />
              <rect x="4" y="8" width="2" height="3" fill="#6D4C32" />
              <rect x="7" y="7" width="2" height="2" fill="#E8C987" />
            </svg>
          </span>
          <span className="whitespace-nowrap font-display text-sm font-bold leading-none tracking-tight text-valley-ink">
            {profile.logoInitials}
            <span className="hidden font-semibold text-valley-muted lg:inline">
              {" "}
              • Evan Varian
            </span>
          </span>
        </a>

        {/* Center Column: Desktop Links (Pinned to exact optical center, zero shift across themes) */}
        <ul className="hidden items-center gap-1 md:flex md:justify-self-center">
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.id;
            return (
              <li key={link.id} className="flex items-center">
                <button
                  type="button"
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.href)}
                  aria-current={active ? "page" : undefined}
                  className={`relative box-border inline-flex h-8 items-center justify-center whitespace-nowrap rounded-xl px-3.5 text-xs font-semibold leading-none transition-colors lg:text-[13px] ${
                    active
                      ? "text-valley-ink"
                      : "text-valley-muted hover:text-valley-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="valley-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="box-border absolute inset-0 -z-10 rounded-xl border border-valley-border bg-valley-inset/90"
                    />
                  )}
                  <span>{link.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Right Column: Theme Toggle & Resume */}
        <div className="hidden items-center gap-2.5 md:flex md:justify-self-end">
          <ThemeToggle />
          <a
            href={profile.cvUrl}
            download
            id="nav-download-cv"
            className="box-border inline-flex h-8 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-transparent bg-valley-accent px-3.5 text-xs font-semibold leading-none text-valley-accent-fg transition-colors hover:bg-valley-accent-hover"
          >
            <Download size={13} className="block shrink-0" />
            <span>CV</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle compact />
          <button
            type="button"
            id="nav-mobile-menu-btn"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={
              isOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={isOpen}
            className="box-border flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-valley-border bg-valley-surface text-valley-ink"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="pointer-events-auto mt-2 w-[calc(100%-24px)] max-w-[960px] overflow-hidden rounded-2xl border border-valley-border bg-valley-surface/95 p-4 shadow-valley backdrop-blur-xl sm:w-[calc(100%-48px)] md:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5">
              {NAV_LINKS.map((link) => {
                const active = activeSection === link.id;
                return (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNavClick(link.href)}
                      className={`box-border flex h-10 w-full items-center rounded-xl border px-3.5 text-left text-sm font-semibold leading-none transition-colors ${
                        active
                          ? "border-valley-border bg-valley-inset text-valley-ink"
                          : "border-transparent text-valley-muted hover:bg-valley-inset/50 hover:text-valley-ink"
                      }`}
                    >
                      {link.label}
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 flex items-center justify-between border-t border-valley-border pt-3">
              <span className="font-mono text-xs leading-none text-valley-soft">
                {profile.name}
              </span>
              <a
                href={profile.cvUrl}
                download
                className="inline-flex h-8 items-center gap-1.5 rounded-full bg-valley-accent px-4 text-xs font-semibold leading-none text-valley-accent-fg"
              >
                <Download size={14} className="block shrink-0" />
                <span>Download CV</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
