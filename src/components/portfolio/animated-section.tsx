"use client";

import { motion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

type AnimatedSectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

const reveal: Variants = {
  hidden: { opacity: 0, y: 28, scale: 0.985, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

export function AnimatedSection({ id, className, children }: AnimatedSectionProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(media.matches);
    update();
    media.addEventListener("change", update);

    return () => {
      media.removeEventListener("change", update);
    };
  }, []);

  return (
    <motion.section
      id={id}
      className={cn("relative scroll-mt-24 py-10 sm:py-16", className)}
      variants={reveal}
      initial={isMobile ? "visible" : "hidden"}
      animate={isMobile ? "visible" : undefined}
      whileInView={isMobile ? undefined : "visible"}
      viewport={isMobile ? undefined : { once: true, amount: 0.2 }}
    >
      {children}
    </motion.section>
  );
}
