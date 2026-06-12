"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[#fff5f9] via-[#fdf2f8] to-[#fae8ff]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <motion.div
            className="flex flex-col items-center"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="relative mb-5">
              <div className="absolute -inset-4 rounded-full bg-pink-300/40 blur-2xl" />

              <div className="relative rounded-full bg-gradient-to-br from-pink-400 via-fuchsia-400 to-purple-400 p-[4px] shadow-[0_8px_40px_rgba(236,72,153,0.2)]">
                <div className="relative h-32 w-32 overflow-hidden rounded-full ring-4 ring-white/90 sm:h-36 sm:w-36">
                  <Image
                    src={profile.avatar}
                    alt={profile.displayName}
                    fill
                    className="object-cover object-center"
                    priority
                    unoptimized
                    sizes="144px"
                  />
                </div>
              </div>

              <motion.div
                className="absolute -right-2 -top-2"
                animate={{ rotate: [0, 20, -20, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Sparkles className="h-5 w-5 text-pink-400 fill-pink-200" />
              </motion.div>
            </div>

            <motion.p
              className="text-sm font-medium tracking-wide text-pink-400 sm:text-base"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
              @{profile.username}
            </motion.p>

            <motion.div
              className="mt-4 h-1 w-24 overflow-hidden rounded-full bg-pink-100"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-pink-400 to-purple-400"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
