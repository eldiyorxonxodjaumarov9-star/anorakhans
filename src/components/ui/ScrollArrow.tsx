"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export function ScrollArrow() {
  return (
    <motion.a
      href="#social"
      className="mt-10 flex flex-col items-center gap-2 text-pink-300 transition-colors hover:text-pink-500"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.2 }}
    >
      <span className="text-xs font-medium tracking-[0.2em] uppercase">
        Pastga
      </span>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="h-5 w-5" />
      </motion.div>
    </motion.a>
  );
}
