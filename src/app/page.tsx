"use client";

import { motion } from "framer-motion";
import { AutoScroll } from "@/components/effects/AutoScroll";
import { BackgroundEffects } from "@/components/effects/BackgroundEffects";
import { LoadingScreen } from "@/components/effects/LoadingScreen";
import { MouseGlow } from "@/components/effects/MouseGlow";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { SocialCards } from "@/components/sections/SocialCards";

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <AutoScroll />
      <BackgroundEffects />
      <MouseGlow />

      <motion.main
        className="relative z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
      >
        <Hero />
        <SocialCards />
        <Contact />
      </motion.main>
    </>
  );
}
