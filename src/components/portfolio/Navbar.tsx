import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { useState, useEffect } from "react";
import { Download, Menu, X } from "lucide-react";

export const RESUME_URL = "/Mahad-Khalid-Ghafoor-Resume.pdf";

const navItems = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Certifications", href: "#certificates" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navItems.map((n) => n.href.slice(1));
      let currentSection = "hero";
      for (let i = sections.length - 1; i >= 0; i--) {
        const rect = document.getElementById(sections[i])?.getBoundingClientRect();
        if (rect && rect.top <= 200 && rect.bottom >= 200) {
          currentSection = sections[i];
          break;
        }
      }
      setActiveSection(currentSection);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close the mobile menu with Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const scrollToSection = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
    setActiveSection(href.slice(1));
  };

  return (
    <motion.nav
      aria-label="Main"
      className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4"
      initial={reduce ? false : { y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      {/* Desktop / tablet: pill with every section + resume */}
      <div className={`navbar-pill hidden lg:flex transition-all duration-300 ${scrolled ? "scale-105" : "scale-100"}`}>
        <div className="flex items-center gap-1">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.slice(1);
            return (
              <button
                type="button"
                key={item.name}
                onClick={() => scrollToSection(item.href)}
                aria-current={isActive ? "true" : undefined}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
                  isActive ? "text-primary bg-primary/10" : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.div
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                    layoutId="activeIndicator"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
          <a
            href={RESUME_URL}
            download
            className="ml-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Resume
          </a>
        </div>
      </div>

      {/* Mobile: compact bar with name, resume and a menu button */}
      <div className="lg:hidden w-full max-w-md">
        <div className="navbar-pill flex items-center justify-between gap-2 !px-3">
          <button
            type="button"
            onClick={() => scrollToSection("#hero")}
            className="px-2 py-1.5 text-sm font-bold text-foreground"
          >
            Mahad<span className="text-primary">.</span>
          </button>
          <div className="flex items-center gap-1.5">
            <a
              href={RESUME_URL}
              download
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Resume
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="p-2 rounded-lg text-foreground hover:bg-secondary/60"
            >
              {open ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.ul
              id="mobile-menu"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="mt-2 rounded-2xl border border-border/60 bg-card/95 backdrop-blur-md shadow-xl p-2"
            >
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <li key={item.name}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(item.href)}
                      aria-current={isActive ? "true" : undefined}
                      className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium ${
                        isActive ? "text-primary bg-primary/10" : "text-foreground hover:bg-secondary/60"
                      }`}
                    >
                      {item.name}
                    </button>
                  </li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};
