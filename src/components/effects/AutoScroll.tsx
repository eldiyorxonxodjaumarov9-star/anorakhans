"use client";

import { useAutoScroll } from "@/hooks/useAutoScroll";

export function AutoScroll() {
  useAutoScroll(true);
  return null;
}
