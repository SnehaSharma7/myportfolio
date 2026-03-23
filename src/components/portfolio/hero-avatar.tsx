"use client";

import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import {
  MotionValue,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useMemo, useState } from "react";

type TechItem = {
  name: string;
  color: string;
};

type Point = {
  x: number;
  y: number;
};

const SOURCE_POINT: Point = { x: 44, y: 67 };
const ARC_CENTER: Point = { x: 69, y: 33 };
const ARC_RADIUS_X = 18;
const ARC_RADIUS_Y = 12.5;

const techStack: TechItem[] = [
  { name: "HTML", color: "#F97316" },
  { name: "CSS", color: "#3B82F6" },
  { name: "JavaScript", color: "#FACC15" },
  { name: "React", color: "#22D3EE" },
  { name: "Next.js", color: "#8B5CF6" },
];

function getArcPoint(index: number, total: number): Point {
  const startDeg = -166;
  const endDeg = -38;
  const ratio = total > 1 ? index / (total - 1) : 0;
  const theta = ((startDeg + ratio * (endDeg - startDeg)) * Math.PI) / 180;

  return {
    x: ARC_CENTER.x + Math.cos(theta) * ARC_RADIUS_X,
    y: ARC_CENTER.y + Math.sin(theta) * ARC_RADIUS_Y,
  };
}

function getCurvePath(target: Point, index: number) {
  const controlX = SOURCE_POINT.x + (target.x - SOURCE_POINT.x) * 0.56;
  const controlY = SOURCE_POINT.y - 7 - index * 0.7;
  return `M ${SOURCE_POINT.x} ${SOURCE_POINT.y} Q ${controlX} ${controlY} ${target.x} ${target.y}`;
}

function TechTag({
  item,
  index,
  total,
  pointerX,
  pointerY,
}: {
  item: TechItem;
  index: number;
  total: number;
  pointerX: MotionValue<number>;
  pointerY: MotionValue<number>;
}) {
  const point = getArcPoint(index, total);
  const parallaxX = useTransform(pointerX, (value: number) => value * (3.5 + index * 1.15));
  const parallaxY = useTransform(pointerY, (value: number) => -value * (3.5 + index * 1.15));

  return (
    <motion.div
      className="pointer-events-none absolute z-40"
      style={{ left: `${point.x}%`, top: `${point.y}%`, x: parallaxX, y: parallaxY }}
      initial={{ opacity: 0, scale: 0.95, y: 5 }}
      animate={{ opacity: 1, scale: 1, y: [0, -4, 0], x: 0 }}
      transition={{
        opacity: { duration: 0.45, delay: index * 0.09 },
        scale: { duration: 0.45, delay: index * 0.09 },
        y: {
          duration: 7.2,
          delay: index * 0.28,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        },
      }}
    >
      <div
        className="whitespace-nowrap rounded-full border border-white/20 bg-[#0d1527]/72 px-2.5 py-1.5 text-[10px] font-semibold text-[#E5E7EB] backdrop-blur-xl"
        style={{
          boxShadow: `0 8px 18px rgba(0,0,0,0.3), 0 0 7px color-mix(in srgb, ${item.color} 18%, transparent), inset 0 0 0 1px ${item.color}33`,
        }}
      >
        {item.name}
      </div>
    </motion.div>
  );
}

type HeroAvatarProps = {
  entryDelay?: number;
};

export function HeroAvatar({ entryDelay = 0 }: HeroAvatarProps) {
  const [isFinePointer, setIsFinePointer] = useState(false);
  const rhythmDuration = 2.4;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);

  const rotateX = useSpring(tiltX, { stiffness: 170, damping: 22, mass: 0.55 });
  const rotateY = useSpring(tiltY, { stiffness: 170, damping: 22, mass: 0.55 });

  const interactiveGlow = useMotionTemplate`radial-gradient(380px circle at ${glowX}% ${glowY}%, rgba(34,211,238,0.18), rgba(139,92,246,0.11) 40%, transparent 66%)`;

  const arcPoints = useMemo(
    () => techStack.map((_, index) => getArcPoint(index, techStack.length)),
    [],
  );

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");
    const update = () => setIsFinePointer(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const nx = (x - rect.width / 2) / (rect.width / 2);
    const ny = (y - rect.height / 2) / (rect.height / 2);

    pointerX.set(nx);
    pointerY.set(ny);
    tiltX.set(-ny * 5.8);
    tiltY.set(nx * 5.8);
    glowX.set((x / rect.width) * 100);
    glowY.set((y / rect.height) * 100);
  };

  const reset = () => {
    pointerX.set(0);
    pointerY.set(0);
    tiltX.set(0);
    tiltY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2 + entryDelay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      whileHover={{ scale: 1.015 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className="group relative mx-auto w-full max-w-140"
    >
      <div className="pointer-events-none absolute -inset-8 -z-20 rounded-[44px] bg-linear-to-br from-[#22D3EE]/10 via-[#3B82F6]/5 to-[#8B5CF6]/10 opacity-75 blur-3xl transition duration-700 group-hover:opacity-90" />

      <motion.div
        animate={{ opacity: [0.11, 0.2, 0.11], scale: [1, 1.05, 1] }}
        transition={{ duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-20 h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#8B5CF6]/13 blur-3xl"
      />

      <motion.div
        animate={{ opacity: [0.09, 0.16, 0.09], scale: [1, 1.04, 1] }}
        transition={{ duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.14 }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-20 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22D3EE]/8 blur-3xl"
      />

      <div className="absolute inset-0 z-30">
        <svg viewBox="0 0 100 100" className="pointer-events-none h-full w-full overflow-visible">
          <defs>
            <linearGradient id="beamGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(34,211,238,0.04)" />
              <stop offset="45%" stopColor="rgba(34,211,238,0.22)" />
              <stop offset="80%" stopColor="rgba(139,92,246,0.32)" />
              <stop offset="100%" stopColor="rgba(139,92,246,0.05)" />
            </linearGradient>
          </defs>

          {arcPoints.map((point, index) => {
            const tech = techStack[index];
            return (
              <g key={`${tech.name}-beam`}>
                <motion.path
                  d={getCurvePath(point, index)}
                  fill="none"
                  stroke="url(#beamGradient)"
                  strokeWidth={0.9}
                  strokeOpacity={0.48}
                  strokeDasharray="3 11"
                  animate={{ strokeDashoffset: [10, -18] }}
                  transition={{
                    duration: 4.4 + index * 0.4,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                />
                <motion.circle
                  cx={point.x}
                  cy={point.y}
                  r={0.62}
                  fill={tech.color}
                  animate={{ opacity: [0.45, 0.92, 0.45] }}
                  transition={{ duration: 2.8 + index * 0.25, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                />
              </g>
            );
          })}
        </svg>

        {arcPoints.map((point, index) => {
            const midX = SOURCE_POINT.x + (point.x - SOURCE_POINT.x) * 0.58;
            const midY = SOURCE_POINT.y + (point.y - SOURCE_POINT.y) * 0.52;
            return (
              <motion.span
                key={`particle-${techStack[index].name}`}
                className="pointer-events-none absolute z-30 block h-1.5 w-1.5 rounded-full"
                style={{
                  backgroundColor: techStack[index].color,
                  boxShadow: `0 0 10px ${techStack[index].color}`,
                }}
                animate={{
                  left: [`${SOURCE_POINT.x}%`, `${midX}%`, `${point.x}%`],
                  top: [`${SOURCE_POINT.y}%`, `${midY}%`, `${point.y}%`],
                  opacity: [0, 0.9, 0],
                  scale: [0.55, 1.1, 0.5],
                }}
                transition={{
                  duration: 3.1 + index * 0.35,
                  delay: index * 0.28,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
            );
          })}

        {techStack.map((item, index) => (
          <TechTag
            key={item.name}
            item={item}
            index={index}
            total={techStack.length}
            pointerX={pointerX}
            pointerY={pointerY}
          />
        ))}
      </div>

      <motion.div
        animate={{ y: [0, -5, 0], scale: [1, 1.006, 1] }}
        transition={{ duration: 7.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
        className="relative overflow-visible rounded-3xl border border-white/14 bg-linear-to-br from-white/10 to-white/4 p-3 shadow-[0_24px_72px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
      >
        <motion.div style={{ backgroundImage: interactiveGlow }} className="pointer-events-none absolute inset-0 z-10" />

        <div className="relative z-20 mb-2 flex items-center justify-between px-2 pt-1">
          <div>
            <p className="text-[11px] text-[#70809c]">Frontend Developer</p>
            <p className="text-sm font-semibold text-[#E5E7EB]">Available for Work</p>
          </div>
          <span className="flex items-center gap-1.5 rounded-full border border-[#22D3EE]/35 bg-[#22D3EE]/10 px-2.5 py-1 text-[11px] font-medium text-[#22D3EE]">
            <span className="inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-[#22D3EE]" />
            Online
          </span>
        </div>

        <div className="relative z-20 overflow-hidden rounded-2xl border border-white/8 bg-[#0a1020]/82 px-2">
          <motion.div
            className="pointer-events-none absolute inset-x-4 top-4 z-20 rounded-lg border border-white/12 bg-[#0e1730]/60 px-3 py-2 text-[10px] text-[#b9c4d9] backdrop-blur-md"
            animate={{ y: [0, -4, 0], opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 6.2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          >
            Building delightful product interfaces
          </motion.div>

          <motion.div
            className="pointer-events-none absolute bottom-5 right-6 z-20 rounded-md border border-[#22D3EE]/25 bg-[#0d1a32]/55 px-2.5 py-1.5 text-[10px] text-[#9dc9df] backdrop-blur-md"
            animate={{ y: [0, -3, 0], opacity: [0.65, 0.95, 0.65] }}
            transition={{ duration: 5.4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.4 }}
          >
            Live Frontend Preview
          </motion.div>

          <motion.div
            className="pointer-events-none absolute z-30 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22D3EE]/18 blur-2xl"
            style={{ left: `${SOURCE_POINT.x}%`, top: `${SOURCE_POINT.y}%` }}
            animate={{ opacity: [0.16, 0.34, 0.16], scale: [1, 1.16, 1] }}
            transition={{ duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />

          <motion.div
            className="pointer-events-none absolute z-30 h-36 w-36 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#22D3EE]/15"
            style={{ left: `${SOURCE_POINT.x}%`, top: `${SOURCE_POINT.y}%` }}
            animate={{ rotate: 360, opacity: [0.2, 0.35, 0.2] }}
            transition={{ rotate: { duration: 16, repeat: Number.POSITIVE_INFINITY, ease: "linear" }, opacity: { duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" } }}
          />
          <motion.div
            className="pointer-events-none absolute z-30 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8B5CF6]/18"
            style={{ left: `${SOURCE_POINT.x}%`, top: `${SOURCE_POINT.y}%` }}
            animate={{ rotate: -360, opacity: [0.16, 0.3, 0.16] }}
            transition={{ rotate: { duration: 13, repeat: Number.POSITIVE_INFINITY, ease: "linear" }, opacity: { duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.14 } }}
          />

          <motion.div
            className="pointer-events-none absolute z-20 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#8B5CF6]/30"
            style={{ left: `${SOURCE_POINT.x}%`, top: `${SOURCE_POINT.y}%` }}
            animate={{ opacity: [0.1, 0.26, 0.1], scale: [0.88, 1.22, 0.88] }}
            transition={{ duration: rhythmDuration, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut", delay: 0.14 }}
          />

          <motion.div
            className="relative z-20"
            animate={{
              y: [0, -10, 0],
              rotate: [0, 0.7, 0, -0.7, 0],
              scale: [1, 1.016, 1],
            }}
            transition={{
              duration: 6.8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            style={{ transformOrigin: "48% 74%" }}
          >
            <DotLottieReact
              src="/animations/girl-on-computer.lottie"
              loop
              autoplay
              style={{ width: "100%", height: "336px", transform: "translateX(-4px)" }}
            />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute inset-x-0 top-0 z-30 h-14 bg-linear-to-b from-white/10 via-cyan-200/8 to-transparent"
            animate={{ y: [-12, 286, -12], opacity: [0, 0.32, 0] }}
            transition={{ duration: 7.8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
