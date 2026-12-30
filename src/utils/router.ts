import { useEffect, useState } from "react";

const ROUTE_EVENT = "valley:routechange";

export function navigateTo(path: string, hash?: string) {
  if (typeof window === "undefined") return;

  const targetUrl = hash ? `${path}${hash}` : path;
  if (window.location.pathname !== path || (hash && window.location.hash !== hash)) {
    window.history.pushState({}, "", targetUrl);
    window.dispatchEvent(new Event(ROUTE_EVENT));
  }

  if (hash) {
    // Allow home view to mount before scrolling to section
    window.requestAnimationFrame(() => {
      window.setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 40);
    });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export function usePathname(): string {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  useEffect(() => {
    const sync = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", sync);
    window.addEventListener(ROUTE_EVENT, sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener(ROUTE_EVENT, sync);
    };
  }, []);

  return pathname;
}

export function isAllProjectsRoute(pathname: string): boolean {
  const normalized = pathname.replace(/\/+$/, "").toLowerCase();
  return normalized === "/allproject" || normalized === "/allprojects";
}
