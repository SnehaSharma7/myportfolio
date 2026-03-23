"use client";

import { Github, Linkedin, Mail } from "lucide-react";
import { AnimatedSection } from "@/components/portfolio/animated-section";
import { Magnetic } from "@/components/portfolio/magnetic";
import { SectionHeading } from "@/components/portfolio/section-heading";

export function ContactSection() {
  return (
    <AnimatedSection id="contact" className="px-4 pt-4 pb-4 sm:px-6 sm:pt-8 sm:pb-6">
      <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/3 p-6 backdrop-blur-xl sm:p-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s Build Something Exceptional"
          description="I’m open to frontend roles, freelance projects, and product collaborations. If you’re building something interesting, I’d love to connect."
        />

        <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
          <Magnetic>
            <a
              href="mailto:sharmasneha2546@gmail.com"
              className="ripple-btn inline-flex items-center gap-2 rounded-full bg-linear-to-r from-cyan-400 to-violet-400 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02]"
            >
              <Mail size={16} />
              Email Me
            </a>
          </Magnetic>
          <Magnetic strength={16}>
            <a
              href="https://www.linkedin.com/in/sneha7/"
              target="_blank"
              rel="noreferrer"
              className="ripple-btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:border-cyan-200/70"
            >
              <Linkedin size={14} /> LinkedIn
            </a>
          </Magnetic>
          <Magnetic strength={16}>
            <a
              href="https://github.com/SnehaSharma7"
              target="_blank"
              rel="noreferrer"
              className="ripple-btn inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:border-violet-200/70"
            >
              <Github size={14} /> GitHub
            </a>
          </Magnetic>
        </div>
      </div>
    </AnimatedSection>
  );
}
