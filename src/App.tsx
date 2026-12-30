import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import IdentityRibbon from "./components/IdentityRibbon";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import CertificationsAndSoftSkills from "./components/CertificationsAndSoftSkills";
import Contact from "./components/Contact";
import AllProjectsPage from "./components/AllProjectsPage";
import Footer from "./components/Footer";
import DownloadCVButton from "./components/DownloadCVButton";
import { isAllProjectsRoute, usePathname } from "./utils/router";

function PortfolioRoutes() {
  const pathname = usePathname();
  const showAllProjects = isAllProjectsRoute(pathname);

  return (
    <div className="relative min-h-screen bg-valley-bg text-valley-ink">
      <Navbar />

      <main>
        {showAllProjects ? (
          <AllProjectsPage />
        ) : (
          <>
            <Hero />
            <IdentityRibbon />
            <About />
            <Projects />
            <Skills />
            <CertificationsAndSoftSkills />
            <Contact />
          </>
        )}
      </main>

      <Footer />
      <DownloadCVButton />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioRoutes />
    </ThemeProvider>
  );
}