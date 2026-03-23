"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/portfolio/animated-section";
import { SectionHeading } from "@/components/portfolio/section-heading";

const highlights = [
  {
    icon: "⚡",
    label: "Performance-First",
    desc: "Optimized bundles, lazy loading, and smooth 60fps animations across all devices.",
    color: "#22D3EE",
  },
  {
    icon: "🧩",
    label: "Scalable Systems",
    desc: "Role-based dashboards, multi-tenant apps, and complex workflow UIs built for growth.",
    color: "#A78BFA",
  },
  {
    icon: "🎨",
    label: "Premium UI/UX",
    desc: "Pixel-perfect interfaces that balance aesthetics with usability and conversion.",
    color: "#34D399",
  },
  {
    icon: "🔐",
    label: "Secure & Reliable",
    desc: "Production-grade apps with auth flows, real-time data, and zero-compromise quality.",
    color: "#F59E0B",
  },
];

const stats = [
  { value: "3+", label: "Years Building" },
  { value: "15+", label: "Projects Shipped" },
  { value: "5+", label: "Tech Domains" },
  { value: "100%", label: "Delivery Rate" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export function AboutSection() {
  return (
    <AnimatedSection id="about" className="px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="About Me"
          title="Design-Driven Frontend Engineer"
          description="I build high-trust interfaces for products where clarity, speed, and experience directly affect outcomes."
        />

        {/* Main two-column layout */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-8 lg:grid-cols-2 lg:gap-12"
        >
          {/* Left — bio */}
          <motion.div variants={itemVariants} className="flex flex-col gap-6">
            {/* Who I am card */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/3 p-7 backdrop-blur-xl">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_0%_0%,rgba(34,211,238,0.12),transparent_55%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              {/* Floating accent orb */}
              <motion.div
                className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-cyan-400/10 blur-2xl"
                animate={{ scale: [1, 1.18, 1], opacity: [0.5, 0.85, 0.5] }}
                transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              />

              <div className="relative">
                <p className="mb-2 text-xs font-semibold tracking-[0.2em] text-cyan-300 uppercase">
                  Who I Am
                </p>
                <p className="text-base leading-relaxed text-zinc-300 sm:text-[17px]">
                  A frontend engineer focused on building scalable, high-performance interfaces for real-world products.
                  My work revolves around dashboard-heavy applications, role-based systems, and complex workflows where
                  clarity, performance, and maintainability matter most.
                </p>

                <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-[15px]">
                  I prioritize clean architecture, reusable components, and smooth user experiences — not just visual polish.
                  Currently looking for opportunities to contribute to product-focused teams and build scalable frontend systems.
                </p>
              </div>
            </div>

            {/* Stats row */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-4 gap-3"
            >
              {stats.map((stat) => (
                <motion.div
                  key={stat.label}
                  variants={itemVariants}
                  whileHover={{ y: -4, scale: 1.04 }}
                  transition={{ type: "spring", stiffness: 280, damping: 18 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-3 text-center backdrop-blur-xl"
                >
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.1),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                  <p className="relative text-xl font-bold text-cyan-200">{stat.value}</p>
                  <p className="relative mt-0.5 text-[10px] font-medium text-zinc-400 leading-tight">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Tech stack badge strip */}
            <motion.div variants={itemVariants} className="flex flex-wrap gap-2">
              {["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion", "REST APIs"].map((tech) => (
                <motion.span
                  key={tech}
                  whileHover={{ scale: 1.08, y: -2 }}
                  transition={{ type: "spring", stiffness: 320, damping: 18 }}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-zinc-200 backdrop-blur-md"
                >
                  {tech}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — highlight cards */}
          <motion.div variants={containerVariants} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-5 backdrop-blur-xl"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-400 group-hover:opacity-100 rounded-2xl"
                  style={{
                    background: `radial-gradient(circle at 0% 0%, ${h.color}18, transparent 65%)`,
                  }}
                />

                {/* Animated border accent */}
                <motion.div
                  className="absolute left-0 top-0 h-full w-0.5 rounded-l-2xl"
                  style={{ backgroundColor: h.color }}
                  initial={{ scaleY: 0, originY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.2 + i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                />

                <div className="relative">
                  <motion.div
                    className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl border text-xl"
                    style={{ borderColor: `${h.color}35`, backgroundColor: `${h.color}12` }}
                    animate={{ rotate: [0, 4, -4, 0] }}
                    transition={{ duration: 6 + i * 0.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                  >
                    {h.icon}
                  </motion.div>
                  <p className="mb-1.5 text-sm font-semibold text-zinc-100">{h.label}</p>
                  <p className="text-[13px] leading-relaxed text-zinc-400">{h.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom experience callout */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="group relative mt-8 overflow-hidden rounded-3xl border border-cyan-300/18 bg-[linear-gradient(135deg,rgba(34,211,238,0.06)_0%,rgba(139,92,246,0.06)_100%)] p-6 backdrop-blur-xl sm:p-7"
        >
          {/* Sweep shine on hover */}
          <motion.div
            className="pointer-events-none absolute inset-y-0 -left-32 w-32 bg-linear-to-r from-transparent via-white/6 to-transparent skew-x-[-18deg]"
            initial={{ x: 0 }}
            whileHover={{ x: 600 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          />

          <div className="relative flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="mb-1 text-xs font-semibold tracking-[0.2em] text-violet-300 uppercase">
                Flagship Experience
              </p>
              <h3 className="text-lg font-semibold text-zinc-100 sm:text-xl">
                AI-Powered Attendance Platform
              </h3>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-zinc-400">
                Multi-role dashboard system (Super Admin, Admin, Organization, Employee) with real-time data handling,
                secure auth flows, and complex reporting — built for scale from day one.
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              {["Real-time", "Multi-role", "Secure Auth", "Scale-ready"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-violet-300/25 bg-violet-400/8 px-2.5 py-1 text-[11px] font-medium text-violet-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatedSection>
  );
}
