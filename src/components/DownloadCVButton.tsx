import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { profile } from "../data/profile";

export default function DownloadCVButton() {
  return (
    <motion.a
      href={profile.cvUrl}
      download
      id="floating-download-cv"
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.9, ease: "easeOut" }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      aria-label="Download Resume PDF"
      style={{ backgroundColor: "var(--nav-bg)" }}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full border-2 border-valley-strong px-4 py-2.5 text-xs font-semibold text-valley-ink shadow-valley backdrop-blur-md transition-colors hover:border-valley-accent hover:bg-valley-elevated"
    >
      <Download size={15} className="text-valley-accent" aria-hidden="true" />
      <span className="hidden sm:inline">Resume PDF</span>
    </motion.a>
  );
}