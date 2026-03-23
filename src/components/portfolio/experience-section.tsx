"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/portfolio/animated-section";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { experienceItems } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <AnimatedSection id="experience" className="px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Professional Experience"
          description="Experience building production-grade applications across fintech, government, and SaaS platforms."
        />

        <div className="space-y-4">
          {experienceItems.map((item, index) => (
           <motion.article
  key={item.title}
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.3 }}
  transition={{ duration: 0.55, delay: index * 0.08 }}
  className="rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-xl"
>
  <p className="text-sm text-cyan-300">{item.company}</p>

  <h3 className="mt-1 text-xl font-semibold text-white">
    {item.title}
  </h3>

  <p className="mt-3 text-sm leading-relaxed text-zinc-300">
    {item.summary}
  </p>

  <ul className="mt-4 space-y-2 text-sm text-zinc-300">
    {item.points?.map((point, i) => (
      <li key={i} className="flex gap-2">
        <span className="mt-1 h-1.5 w-1.5 rounded-full bg-cyan-400" />
        <span>{point}</span>
      </li>
    ))}
  </ul>
</motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
