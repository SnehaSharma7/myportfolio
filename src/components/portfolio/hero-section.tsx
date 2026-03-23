"use client";

import dynamic from "next/dynamic";
import { motion, type Variants } from "framer-motion";
import { Magnetic } from "@/components/portfolio/magnetic";

const HeroAvatar = dynamic(
  () => import("@/components/portfolio/hero-avatar").then((mod) => mod.HeroAvatar),
  {
    ssr: false,
    loading: () => (
      <div className="mx-auto h-115 w-full max-w-125 rounded-3xl border border-white/10 bg-[#111827]/45 backdrop-blur-xl" />
    ),
  },
);

const textContainer: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
      staggerChildren: 0.1,
    },
  },
};

const textItem: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const heroScene: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.08,
    },
  },
};

const leftColumn: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(7px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const rightColumn: Variants = {
  hidden: { opacity: 0, x: 26, scale: 0.97, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.78, ease: [0.16, 1, 0.3, 1] as const },
  },
};

export function HeroSection() {
  const rhythmDuration = 2.4;

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-white/10 px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20"
    >
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#0B0F19] via-[#111827] to-[#1b1a31] opacity-85" />
      <div className="pointer-events-none absolute right-[8%] top-1/2 h-56 w-56 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      <motion.div
        className="pointer-events-none absolute -left-16 top-16 h-44 w-44 rounded-full bg-[#8B5CF6]/10 blur-3xl"
        animate={{ y: [0, 18, 0], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 9, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-[24%] z-1 h-0.5 bg-linear-to-r from-transparent via-cyan-300/35 to-transparent"
        animate={{ x: ["-34%", "34%", "-34%"], opacity: [0, 0.95, 0] }}
        transition={{ duration: 7.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute left-[34%] top-[34%] z-2 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/20"
        animate={{ scale: [0.82, 1.28], opacity: [0.42, 0] }}
        transition={{ duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeOut" }}
      />
      <motion.div
        className="pointer-events-none absolute left-[34%] top-[34%] z-2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/10 blur-xl"
        animate={{ scale: [0.9, 1.18, 0.9], opacity: [0.14, 0.38, 0.14] }}
        transition={{ duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
      />
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-[36%] z-3 h-px bg-linear-to-r from-transparent via-cyan-300/70 to-transparent"
        initial={{ opacity: 0, scaleX: 0.2, x: "-28%" }}
        animate={{ opacity: [0, 1, 0], scaleX: [0.2, 1, 0.35], x: ["-28%", "34%", "14%"] }}
        transition={{ duration: 1.15, delay: 0.52, ease: [0.16, 1, 0.3, 1] }}
      />

      <motion.div
        variants={heroScene}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto grid min-h-[78vh] w-full max-w-300 items-center gap-12 lg:grid-cols-2"
      >
        <motion.div variants={leftColumn} className="max-w-xl">
          <motion.div variants={textContainer}>
          <motion.div
            variants={textItem}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/28 bg-cyan-300/8 px-3 py-1 text-[11px] font-medium text-cyan-100"
            animate={{ boxShadow: ["0 0 0 rgba(34,211,238,0)", "0 0 18px rgba(34,211,238,0.25)", "0 0 0 rgba(34,211,238,0)"] }}
            transition={{ duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-cyan-300" />
            Open to Product Frontend Roles
          </motion.div>

          <motion.p
            variants={textItem}
            className="mb-4 text-sm font-medium tracking-wide text-[#9CA3AF]"
          >
            Frontend Engineer • Product UI Specialist • Open to Opportunities
          </motion.p>

          <motion.h1
            variants={textItem}
            className="text-4xl font-semibold leading-tight text-[#E5E7EB] md:text-5xl lg:text-6xl"
          >
            {/* Hi, I&apos;m{" "} */}
            <span className="text-shimmer bg-linear-to-r from-[#22D3EE] to-[#8B5CF6] bg-clip-text text-transparent">
              Frontend Engineer
            </span>
            <br />
           building scalable, high-performance web applications
          </motion.h1>

          <motion.p
            variants={textItem}
            className="mt-5 text-lg leading-relaxed text-[#9CA3AF]"
          >
            I build modern web applications with a strong focus on performance, usability, and real-world product impact. I specialize in dashboards, workflow systems, and data-driven interfaces.
          </motion.p>

          <motion.p
            variants={textItem}
            className="mt-4 max-w-lg text-sm leading-relaxed text-[#9CA3AF]"
          >
            Currently building production-grade applications, including an AI-powered attendance platform with multi-role dashboards and real-time workflows.
          </motion.p>

          <motion.div variants={textItem} className="mt-8 flex flex-wrap gap-3">
            <Magnetic>
              <motion.a
                href="#projects"
                className="ripple-btn rounded-full bg-linear-to-r from-[#22D3EE] to-[#8B5CF6] px-6 py-3 text-sm font-semibold text-slate-950 transition duration-300 hover:scale-[1.03] hover:shadow-[0_0_32px_rgba(34,211,238,0.35)]"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 3.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                View Projects
              </motion.a>
            </Magnetic>
            <Magnetic>
              <motion.a
                href="#contact"
                className="ripple-btn rounded-full border border-[#3B82F6]/45 bg-[#111827]/60 px-6 py-3 text-sm font-semibold text-[#E5E7EB] transition duration-300 hover:scale-[1.03] hover:border-[#22D3EE]/70 hover:shadow-[0_0_24px_rgba(59,130,246,0.2)]"
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 4.2, delay: 0.25, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                Contact Me
              </motion.a>
            </Magnetic>
          </motion.div>
          </motion.div>
        </motion.div>

        <motion.div variants={rightColumn}>
          <HeroAvatar entryDelay={0.24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
