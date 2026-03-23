"use client";

import Image from "next/image";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { useEffect, useState } from "react";
import { Magnetic } from "@/components/portfolio/magnetic";
import { useLiteMotion } from "@/components/portfolio/use-lite-motion";
import type { Project } from "@/data/portfolio";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const isLiteMotion = useLiteMotion();
  const [isFinePointer, setIsFinePointer] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const rotateX = useMotionTemplate`${mouseY}deg`;
  const rotateY = useMotionTemplate`${mouseX}deg`;
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${glowX}% ${glowY}%, rgba(56,189,248,0.22), transparent 50%)`;

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const update = () => setIsFinePointer(media.matches);
    update();
    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || isLiteMotion) {
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    mouseX.set(((x - centerX) / centerX) * 6.2);
    mouseY.set(((centerY - y) / centerY) * 6.2);
    glowX.set((x / rect.width) * 100);
    glowY.set((y / rect.height) * 100);
  };

  const resetTilt = () => {
    mouseX.set(0);
    mouseY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 110, damping: 18, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      whileHover={isFinePointer && !isLiteMotion ? { y: -10, scale: 1.01 } : undefined}
      style={isFinePointer && !isLiteMotion ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
      className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/3 p-4 shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl"
    >
      <motion.div
        style={{ backgroundImage: spotlight }}
        className={`pointer-events-none absolute inset-0 opacity-0 transition duration-300 ${
          isLiteMotion ? "group-hover:opacity-50" : "group-hover:opacity-100"
        }`}
      />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_10%,rgba(56,189,248,0.16),transparent_45%),radial-gradient(circle_at_75%_85%,rgba(167,139,250,0.2),transparent_45%)] opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-transparent transition duration-300 group-hover:ring-cyan-300/35" />

      <div className="relative overflow-hidden rounded-2xl border border-white/10">
        <Image
          src={project.preview}
          alt={project.title}
          width={1200}
          height={720}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-110 group-hover:blur-[1px]"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/65 via-black/0 to-transparent opacity-40 transition duration-500 group-hover:opacity-80" />
      </div>

      <div className="relative mt-4 space-y-4">
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-cyan-100 uppercase"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        <p className="text-sm leading-relaxed text-zinc-300">{project.description}</p>

        {project.note ? <p className="text-xs text-zinc-400">{project.note}</p> : null}

        <div className="flex flex-wrap gap-2">
          {project.tech.map((techItem) => (
            <span
              key={techItem}
              className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-zinc-200"
            >
              {techItem}
            </span>
          ))}
        </div>

        {(project.liveUrl || project.githubUrl) ? (
          <div className="flex items-center gap-3 pt-2">
            {project.liveUrl ? (
              <Magnetic strength={16}>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ripple-btn inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:border-cyan-200/70 hover:text-cyan-100"
                >
                  Live <ArrowUpRight size={14} />
                </a>
              </Magnetic>
            ) : null}
            {project.githubUrl ? (
              <Magnetic strength={16}>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="ripple-btn inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-100 transition hover:border-violet-200/70 hover:text-violet-100"
                >
                  GitHub <Github size={14} />
                </a>
              </Magnetic>
            ) : null}
          </div>
        ) : null}
      </div>
    </motion.article>
  );
}
