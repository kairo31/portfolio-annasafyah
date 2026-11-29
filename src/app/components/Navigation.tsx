import { Terminal, Github, Mail, Linkedin } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";

export function Navigation() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.1, 0.4] },
    );

    ["about", "projects", "contact"].forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-black text-white border-b-[3px] border-black shadow-[0_4px_0_0_#FFD700]">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4 flex items-center justify-between gap-2">
        {/* Left: Logo/Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-[#FFD700] border-2 border-white flex items-center justify-center">
            <Terminal className="w-5 h-5 text-black" />
          </div>
          <span className="hidden sm:inline font-mono font-bold text-[#FFD700]">
            ~/annasafyah
          </span>
          <span className="sm:hidden font-mono font-bold text-[#FFD700]">
            ~/AH
          </span>
        </div>

        {/* Right: Terminal-style Navigation */}
        <div className="flex items-center gap-2 sm:gap-4 md:gap-8">
          <motion.a
            href="#about"
            aria-current={activeSection === "about" ? "location" : undefined}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 440, damping: 28 }}
            className="group relative inline-flex pb-1 font-mono text-xs sm:text-sm"
          >
            <span className="hidden sm:inline"><span className="text-[#00FF00]">cd</span> ~/about</span>
            <span className="sm:hidden">About</span>
            {activeSection === "about" ? (
              <motion.span layoutId="active-nav-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-[#FFD700]" />
            ) : (
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#FFD700] transition-transform duration-150 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
            )}
          </motion.a>
          <motion.a
            href="#projects"
            aria-current={activeSection === "projects" ? "location" : undefined}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 440, damping: 28 }}
            className="group relative inline-flex pb-1 font-mono text-xs sm:text-sm"
          >
            <span className="hidden sm:inline"><span className="text-[#00FF00]">ls</span> ./projects</span>
            <span className="sm:hidden">Projects</span>
            {activeSection === "projects" ? (
              <motion.span layoutId="active-nav-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-[#FFD700]" />
            ) : (
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#FFD700] transition-transform duration-150 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
            )}
          </motion.a>
          <motion.a
            href="#contact"
            aria-current={activeSection === "contact" ? "location" : undefined}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 440, damping: 28 }}
            className="group relative inline-flex pb-1 font-mono text-xs sm:text-sm"
          >
            <span className="hidden sm:inline"><span className="text-[#00FF00]">cat</span> contact.txt</span>
            <span className="sm:hidden">Contact</span>
            {activeSection === "contact" ? (
              <motion.span layoutId="active-nav-underline" className="absolute inset-x-0 bottom-0 h-0.5 bg-[#FFD700]" />
            ) : (
              <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-[#FFD700] transition-transform duration-150 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
            )}
          </motion.a>

          {/* Social Icons */}
          <div className="hidden md:flex items-center gap-3 ml-4 pl-4 border-l border-gray-600">
            <motion.a
              href="https://github.com/kairo31"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ color: "#FFD700", y: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 440, damping: 28 }}
            >
              <Github className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/annasafyahh"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ color: "#FFD700", y: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 440, damping: 28 }}
            >
              <Linkedin className="w-5 h-5" />
            </motion.a>
            <motion.a
              href="mailto:annasafyahh@gmail.com"
              whileHover={{ color: "#FFD700", y: -2 }}
              whileTap={{ scale: 0.94 }}
              transition={{ type: "spring", stiffness: 440, damping: 28 }}
            >
              <Mail className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </div>
    </nav>
  );
}
