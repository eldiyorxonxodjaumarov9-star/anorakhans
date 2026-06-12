"use client";

import { useEffect } from "react";

const START_DELAY_MS = 3_000;
const SCROLL_SPEED = 0.6;
const BOTTOM_PAUSE_MS = 2_000;
const RESET_DURATION_MS = 2_000;

export function useAutoScroll(enabled = true) {
  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    const html = document.documentElement;
    let animationId = 0;
    let startTimeout: ReturnType<typeof setTimeout> | null = null;
    let bottomTimeout: ReturnType<typeof setTimeout> | null = null;
    let resumeTimeout: ReturnType<typeof setTimeout> | null = null;
    let isActive = false;
    let isResetting = false;

    const getMaxScroll = () =>
      Math.max(html.scrollHeight - window.innerHeight, 0);

    const tick = () => {
      if (!isActive || isResetting) return;

      const maxScroll = getMaxScroll();

      if (maxScroll <= 0) {
        animationId = requestAnimationFrame(tick);
        return;
      }

      const current = window.scrollY;

      if (current >= maxScroll - 1) {
        isResetting = true;

        bottomTimeout = setTimeout(() => {
          const startY = window.scrollY;
          const startTime = performance.now();

          const easeReset = (time: number) => {
            const elapsed = time - startTime;
            const progress = Math.min(elapsed / RESET_DURATION_MS, 1);
            const eased = 1 - Math.pow(1 - progress, 3);

            window.scrollTo(0, startY * (1 - eased));

            if (progress < 1) {
              animationId = requestAnimationFrame(easeReset);
            } else {
              resumeTimeout = setTimeout(() => {
                isResetting = false;
                animationId = requestAnimationFrame(tick);
              }, 600);
            }
          };

          animationId = requestAnimationFrame(easeReset);
        }, BOTTOM_PAUSE_MS);

        return;
      }

      window.scrollTo(0, current + SCROLL_SPEED);
      animationId = requestAnimationFrame(tick);
    };

    const start = () => {
      html.style.scrollBehavior = "auto";
      isActive = true;
      animationId = requestAnimationFrame(tick);
    };

    startTimeout = setTimeout(start, START_DELAY_MS);

    return () => {
      isActive = false;
      isResetting = false;
      if (startTimeout) clearTimeout(startTimeout);
      if (bottomTimeout) clearTimeout(bottomTimeout);
      if (resumeTimeout) clearTimeout(resumeTimeout);
      cancelAnimationFrame(animationId);
      html.style.scrollBehavior = "";
    };
  }, [enabled]);
}
