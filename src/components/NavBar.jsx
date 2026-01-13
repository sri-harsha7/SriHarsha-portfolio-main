import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Home,
  User,
  Code2,
  Briefcase,
  GraduationCap,
  Mail,
  FileText
} from "lucide-react";

const NavBar = () => {
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { name: "Home", id: "home", icon: <Home size={20} /> },
    { name: "About", id: "about", icon: <User size={20} /> },
    { name: "Skills", id: "skills", icon: <Code2 size={20} /> },
    { name: "Projects", id: "projects", icon: <Briefcase size={20} /> },
    { name: "Education", id: "education", icon: <GraduationCap size={20} /> },
    { name: "Contact", id: "contact", icon: <Mail size={20} /> },
  ];

  // Scroll to section handler
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveSection(id);
    }
  };

  // Spy on scroll position to update active state
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-50% 0px -50% 0px" // Trigger when section is in the middle of viewport
      }
    );

    navItems.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <motion.nav
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className="bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 flex items-center gap-2 shadow-2xl"
    >
      {navItems.map((item) => {
        const isActive = activeSection === item.id;

        return (
          <button
            key={item.id}
            onClick={() => scrollToSection(item.id)}
            className="relative focus:outline-none"
          >
            <motion.div
              className={`relative p-3 rounded-xl transition-colors duration-200 group ${isActive
                ? "bg-white/10 text-white"
                : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {item.icon}

              {/* Tooltip */}
              <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 backdrop-blur-md text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/5 pointer-events-none">
                {item.name}
              </span>

              {/* Active Indicator */}
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-white/10 rounded-xl -z-10"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </motion.div>
          </button>
        );
      })}

      {/* Separator for Resume */}
      <div className="w-px h-6 bg-white/10 mx-2" />

      <a
        href="https://drive.google.com/file/d/1s1UrSs2nd2k2uX6cVd-o18lJNkw-RPop/view?usp=sharing"
        target="_blank"
        rel="noopener noreferrer"
        className="p-3 text-slate-400 hover:text-[#38bdf8] transition-colors relative group"
      >
        <FileText size={20} />
        <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-black/80 backdrop-blur-md text-xs rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/5 pointer-events-none">
          Resume
        </span>
      </a>
    </motion.nav>
  );
};

export default NavBar;
