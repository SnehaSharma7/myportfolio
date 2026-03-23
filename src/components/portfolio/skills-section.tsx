"use client";

import { motion } from "framer-motion";
import { Code2, Paintbrush, Wrench } from "lucide-react";
import { AnimatedSection } from "@/components/portfolio/animated-section";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { skillGroups } from "@/data/portfolio";

const icons = [Code2, Paintbrush, Wrench];

export function SkillsSection() {
  return (
    <AnimatedSection id="skills" className="px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Capabilities"
          title="Skills That Ship Reliable Frontend Products"
          description="Practical stack depth across development, UI systems, and product delivery tooling."
        />

        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[index];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/3 p-5 backdrop-blur-xl"
              >
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_0%,rgba(56,189,248,0.2),transparent_45%),radial-gradient(circle_at_100%_100%,rgba(167,139,250,0.2),transparent_45%)] opacity-0 transition duration-300 group-hover:opacity-100" />
                <div className="mb-4 inline-flex rounded-xl border border-cyan-200/20 bg-cyan-300/10 p-2.5 text-cyan-100">
                  <Icon size={18} />
                </div>
                <h3 className="mb-4 text-lg font-semibold text-white">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2 }}
                      className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-zinc-200"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
