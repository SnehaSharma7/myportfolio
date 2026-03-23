"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { useLiteMotion } from "@/components/portfolio/use-lite-motion";

type SmoothScrollProviderProps = {
  children: React.ReactNode;
};

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const isLiteMotion = useLiteMotion();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    const useLite = isMobile || isLiteMotion;

    const lenis = new Lenis({
      duration: useLite ? 0.75 : 1.1,
      smoothWheel: true,
      wheelMultiplier: useLite ? 0.72 : 0.9,
      touchMultiplier: 1,
      lerp: useLite ? 0.12 : 0.085,
    });

    let rafId = 0;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [isLiteMotion]);

  return <>{children}</>;
}
