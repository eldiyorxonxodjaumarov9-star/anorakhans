"use client";

import { motion } from "framer-motion";
import { useCallback, useState, type MouseEvent, type ReactNode } from "react";
import type { SocialColor } from "@/lib/data";

type Ripple = { x: number; y: number; id: number };

type RippleButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  glowColor?: SocialColor;
};

const glowMap: Record<SocialColor, string> = {
  rose: "hover:glow-rose hover:border-pink-300/50",
  lavender: "hover:glow-lavender hover:border-purple-300/50",
  peach: "hover:glow-peach hover:border-rose-300/50",
};

export function RippleButton({
  children,
  onClick,
  href,
  className = "",
  glowColor = "rose",
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = useCallback(
    (e: MouseEvent<HTMLElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const ripple: Ripple = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        id: Date.now(),
      };
      setRipples((prev) => [...prev, ripple]);
      setTimeout(
        () => setRipples((prev) => prev.filter((r) => r.id !== ripple.id)),
        600,
      );
      onClick?.();
    },
    [onClick],
  );

  const content = (
    <>
      {ripples.map((ripple) => (
        <motion.span
          key={ripple.id}
          className="pointer-events-none absolute rounded-full bg-pink-200/40"
          style={{ left: ripple.x, top: ripple.y }}
          initial={{ width: 0, height: 0, x: 0, y: 0, opacity: 0.6 }}
          animate={{ width: 300, height: 300, x: -150, y: -150, opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      ))}
      {children}
    </>
  );

  const baseClass = `relative overflow-hidden glass rounded-3xl transition-all duration-300 ${glowMap[glowColor]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={baseClass}
        onClick={handleClick}
      >
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={baseClass} onClick={handleClick}>
      {content}
    </button>
  );
}
