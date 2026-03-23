"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/portfolio/magnetic";
import { navItems } from "@/data/portfolio";
import { syncMotionModeFromStorage } from "@/lib/motion-mode";

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#home");

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (value) => {
      setIsScrolled(value > 24);
    });

    return () => unsubscribe();
  }, [scrollY]);

  useEffect(() => {
    syncMotionModeFromStorage();
  }, []);

  useEffect(() => {
    const ids = ["home", "projects", "skills", "about", "services", "experience", "contact"];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target?.id) {
          setActiveHash(`#${visible.target.id}`);
        }
      },
      { threshold: [0.25, 0.5, 0.75], rootMargin: "-20% 0px -50% 0px" },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      observer.disconnect();
    };
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled
          ? "border-white/20 bg-[#05070d]/65 shadow-[0_12px_48px_rgba(0,0,0,0.35)] backdrop-blur-2xl"
          : "border-white/10 bg-[#05070d]/45 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#home" className="text-sm font-semibold tracking-[0.2em] text-cyan-200 uppercase">
          Dev Portfolio
        </a>
        <nav className="hidden items-center gap-5 md:flex">
          {navItems.map((item) => (
            <Magnetic key={item.href} strength={14}>
              <a
                href={item.href}
                className={`group relative text-sm transition ${
                  activeHash === item.href ? "text-cyan-100" : "text-zinc-300 hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1 left-0 h-px bg-linear-to-r from-cyan-300 to-violet-300 transition-all duration-300 ${
                    activeHash === item.href ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            </Magnetic>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Magnetic strength={14}>
            <a
              href="/projects/resume.pdf"
              download
              className="ripple-btn hidden rounded-full border border-violet-300/40 bg-violet-400/10 px-4 py-1.5 text-xs font-semibold text-violet-100 transition hover:border-violet-200/70 hover:bg-violet-300/20 sm:inline-flex items-center gap-1.5"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
              Resume
            </a>
          </Magnetic>
          <Magnetic strength={18}>
            <a
              href="#contact"
              className="ripple-btn rounded-full border border-cyan-300/40 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-100 transition hover:border-cyan-200/70 hover:bg-cyan-300/20"
            >
              Let&apos;s Talk
            </a>
          </Magnetic>
        </div>
      </div>
    </motion.header>
  );
}
