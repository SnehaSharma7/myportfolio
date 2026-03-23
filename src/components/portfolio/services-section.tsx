"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { AnimatedSection } from "@/components/portfolio/animated-section";
import { SectionHeading } from "@/components/portfolio/section-heading";
import { services } from "@/data/portfolio";

export function ServicesSection() {
  return (
    <AnimatedSection id="services" className="px-4 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title="Freelance & Services"
          description="I offer frontend development services focused on building high-quality, scalable web applications."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {services.map((service, index) => (
            <motion.div
              key={service}
              initial={{ opacity: 0, x: index % 2 === 0 ? -16 : 16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -3, scale: 1.01 }}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/3 p-4 text-zinc-100 backdrop-blur-xl"
            >
              <span className="rounded-lg border border-cyan-300/25 bg-cyan-300/10 p-2 text-cyan-100">
                <Sparkles size={16} />
              </span>
              <p className="text-sm sm:text-base">{service}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
