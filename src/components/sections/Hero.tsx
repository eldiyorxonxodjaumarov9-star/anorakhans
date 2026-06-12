"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import Image from "next/image";
import { profile } from "@/lib/data";
import { ScrollArrow } from "@/components/ui/ScrollArrow";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col items-center justify-center section-padding"
    >
      <div className="container-custom flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mb-6"
        >
          <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-pink-300/50 via-purple-300/40 to-pink-300/50 blur-2xl" />

          <div className="relative rounded-full bg-gradient-to-br from-pink-400 via-fuchsia-400 to-purple-400 p-[4px] shadow-[0_8px_40px_rgba(236,72,153,0.25)]">
            <div className="relative h-36 w-36 overflow-hidden rounded-full ring-4 ring-white/80 sm:h-44 sm:w-44">
              <Image
                src={profile.avatar}
                alt={profile.displayName}
                fill
                className="object-cover object-center"
                priority
                unoptimized
                sizes="(max-width: 640px) 144px, 176px"
              />
            </div>
          </div>

          <motion.div
            className="absolute -right-1 -top-1 text-pink-400"
            animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Sparkles className="h-5 w-5 fill-pink-200" />
          </motion.div>
        </motion.div>

        <motion.p
          className="text-sm font-medium tracking-wide text-pink-400/80 sm:text-base"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          @{profile.username}
        </motion.p>

        <motion.h1
          className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#831843] sm:text-4xl md:text-5xl"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {profile.displayName}
        </motion.h1>

        <motion.div
          className="mt-2 h-1 w-16 rounded-full bg-gradient-to-r from-pink-300 via-fuchsia-300 to-purple-300"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        />

        <motion.div
          className="mt-6 max-w-sm space-y-2.5 rounded-3xl glass px-6 py-5"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.55 }}
        >
          {profile.bio.map((line, index) => (
            <motion.p
              key={line}
              className="text-sm leading-relaxed text-[#7c4d63] sm:text-base"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.65 + index * 0.08 }}
            >
              {line}
            </motion.p>
          ))}
        </motion.div>

        <ScrollArrow />
      </div>
    </section>
  );
}
