"use client";

import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

const SPARKLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: ((i * 19 + 11) % 92) + 4,
  y: ((i * 27 + 9) % 88) + 6,
  size: (i % 3) + 3,
  delay: (i % 6) * 0.5,
  duration: 2 + (i % 3),
}));

const HEARTS = Array.from({ length: 8 }, (_, i) => ({
  id: i,
  x: ((i * 31 + 15) % 85) + 8,
  y: ((i * 23 + 20) % 80) + 10,
  delay: i * 0.8,
  duration: 4 + (i % 3),
  scale: 0.5 + (i % 3) * 0.15,
}));

function SoftOrbs() {
  return (
    <>
      <div className="pointer-events-none absolute -left-20 top-[10%] h-72 w-72 rounded-full bg-pink-300/30 blur-[80px]" />
      <div className="pointer-events-none absolute -right-16 top-[25%] h-64 w-64 rounded-full bg-purple-300/25 blur-[70px]" />
      <div className="pointer-events-none absolute bottom-[15%] left-1/3 h-56 w-56 rounded-full bg-rose-200/35 blur-[60px]" />
      <motion.div
        className="pointer-events-none absolute left-1/2 top-[40%] h-48 w-48 -translate-x-1/2 rounded-full bg-fuchsia-200/20 blur-[50px]"
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </>
  );
}

function FloatingHearts() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {HEARTS.map((h) => (
        <motion.div
          key={h.id}
          className="heart-float absolute text-pink-300/50"
          style={{
            left: `${h.x}%`,
            top: `${h.y}%`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          <Heart
            className="fill-pink-200/60"
            style={{ width: 12 + h.scale * 16, height: 12 + h.scale * 16 }}
          />
        </motion.div>
      ))}
    </div>
  );
}

function SparkleField() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {SPARKLES.map((s) => (
        <div
          key={s.id}
          className="sparkle-dot absolute rounded-full bg-pink-300"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function BackgroundEffects() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-b from-[#fff5f9] via-[#fdf2f8] to-[#fae8ff]">
      <SoftOrbs />

      {mounted && (
        <>
          <SparkleField />
          <FloatingHearts />
        </>
      )}

      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-pink-100/40 to-transparent" />

      <div className="absolute right-6 top-8 opacity-20">
        <Sparkles className="h-6 w-6 text-pink-400" />
      </div>
      <div className="absolute left-8 top-1/3 opacity-15">
        <Sparkles className="h-4 w-4 text-purple-400" />
      </div>
    </div>
  );
}
