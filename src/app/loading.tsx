"use client";

import { motion } from "framer-motion";

export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-[#05070d]">
      <div className="flex flex-col items-center gap-5">
        <motion.div
          className="size-14 rounded-2xl border border-cyan-200/30 bg-linear-to-br from-cyan-300/20 to-violet-300/20"
          animate={{ rotate: 360 }}
          transition={{ duration: 2.4, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
        />
        <motion.p
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
          className="text-xs font-semibold tracking-[0.2em] text-cyan-100 uppercase"
        >
          Loading Portfolio
        </motion.p>
      </div>
    </div>
  );
}
