"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

function StaggerHeading({
  text,
  className,
}: {
  text: string;
  className: string;
}) {
  const chars = text.split("");
  const center = (chars.length - 1) / 2;

  return (
    <motion.h1 className={className} aria-label={text}>
      {chars.map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          className="inline-block"
          initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, scale: [0.96, 1.04, 1], filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
          transition={{
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
            delay: Math.abs(index - center) * 0.045,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.h1>
  );
}

export function IntroOverlay() {
  const [isVisible, setIsVisible] = useState(true);
  const [phase, setPhase] = useState<"intro" | "brand" | "outro">("intro");
  const rhythmDuration = 2.4;

  useEffect(() => {
    const timers: number[] = [];

    timers.push(
      window.setTimeout(() => {
        setPhase("brand");
      }, 650),
    );
    timers.push(
      window.setTimeout(() => {
        setPhase("outro");
      }, 1650),
    );
    timers.push(
      window.setTimeout(() => {
        setIsVisible(false);
      }, 2450),
    );

    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          className="fixed inset-0 z-90 overflow-hidden bg-[#05070d]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.4, 0, 0.2, 1] } }}
          aria-hidden
        >
          <motion.div
            className="absolute inset-0 bg-linear-to-br from-[#0B0F19] via-[#111827] to-[#1f1b3b]"
            animate={{ scale: [1, 1.08], opacity: [1, 0.92] }}
            transition={{ duration: 2.2, ease: "easeOut" }}
          />

          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 z-8 h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/22"
            animate={{ scale: [0.82, 1.24], opacity: [0.38, 0] }}
            transition={{ duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeOut" }}
          />
          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 z-8 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/18"
            animate={{ scale: [0.86, 1.18], opacity: [0.3, 0] }}
            transition={{ duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeOut", delay: 0.14 }}
          />

              <motion.div
                className="pointer-events-none absolute inset-0 z-7"
                animate={
                  phase === "brand"
                    ? { opacity: [0, 0.38, 0], scale: [0.92, 1.12, 1.02] }
                    : { opacity: 0, scale: 1 }
                }
                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  background:
                    "radial-gradient(circle at 50% 50%, rgba(34,211,238,0.22) 0%, rgba(139,92,246,0.16) 34%, rgba(5,7,13,0) 68%)",
                }}
              />

              <motion.div
                className="pointer-events-none absolute inset-x-0 top-1/2 z-8 h-px -translate-y-1/2 bg-linear-to-r from-transparent via-cyan-200/90 to-transparent"
                animate={phase === "brand" ? { opacity: [0, 1, 0], scaleX: [0.2, 1, 0.4] } : { opacity: 0, scaleX: 0.2 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />

              <motion.div
                className="absolute inset-x-0 top-0 z-6 h-1/2 border-b border-cyan-300/10 bg-linear-to-b from-[#091126] via-[#0d1730] to-[#0d1730]/85"
                animate={{ y: phase === "outro" ? "-115%" : "0%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.div
                className="absolute inset-x-0 bottom-0 z-6 h-1/2 border-t border-violet-300/10 bg-linear-to-t from-[#120f2a] via-[#121937] to-[#121937]/85"
                animate={{ y: phase === "outro" ? "115%" : "0%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              />

          <motion.div
            className="absolute left-1/2 top-1/2 h-[48vw] w-[48vw] max-h-130 max-w-130 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/25"
                animate={{ scale: [0.82, 1.15], opacity: [0.8, 0] }}
                transition={{ duration: 2.2, ease: "easeOut" }}
          />
          <motion.div
            className="absolute left-1/2 top-1/2 h-[38vw] w-[38vw] max-h-105 max-w-105 -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/20"
            animate={{ scale: [0.86, 1.08], opacity: [0.7, 0] }}
            transition={{ duration: 1.9, ease: "easeOut", delay: 0.12 }}
          />
          <motion.div
            className="absolute inset-x-0 h-24 bg-linear-to-b from-cyan-200/20 via-cyan-200/8 to-transparent"
            animate={{ y: ["-15%", "105%"] }}
            transition={{ duration: 1.2, ease: "easeInOut", repeat: 1, repeatType: "reverse" }}
          />

          <div className="relative z-10 flex h-full items-center justify-center px-6">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.p
                className="mb-3 text-xs font-semibold tracking-[0.35em] text-cyan-100/85 uppercase"
                animate={{ letterSpacing: ["0.3em", "0.5em", "0.35em"], opacity: [0.7, 1, 0.85] }}
                transition={{ duration: rhythmDuration, ease: "easeInOut", repeat: Number.POSITIVE_INFINITY }}
              >
                Crafting Premium Frontend Experiences
              </motion.p>

              <motion.div
                className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-[min(70vw,760px)] -translate-x-1/2 -translate-y-1/2 bg-linear-to-r from-transparent via-cyan-200/20 to-transparent blur-xl"
                animate={{ x: ["-22%", "22%", "-22%"], opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.15, ease: "easeInOut", delay: 0.22 }}
              />

              <AnimatePresence mode="wait">
                {phase === "intro" ? (
                  <motion.div
                    key="monogram"
                    initial={{ opacity: 0, scale: 0.88, rotate: -6 }}
                    animate={{ opacity: 1, scale: [0.9, 1.08, 1], rotate: [0, 1.2, 0] }}
                    exit={{ opacity: 0, y: -18, scale: 0.94 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <StaggerHeading
                      text="SNEHA SHARMA"
                      className="text-3xl font-semibold tracking-[0.12em] text-[#E5E7EB] md:text-6xl"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="wordmark"
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: [0.96, 1.02, 1] }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <StaggerHeading
                      text="DEV PORTFOLIO"
                      className="text-4xl font-semibold tracking-tight text-[#E5E7EB] md:text-6xl"
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                className="mx-auto mt-5 h-0.5 w-40 bg-linear-to-r from-transparent via-cyan-300 to-transparent"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.1 }}
              />
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
