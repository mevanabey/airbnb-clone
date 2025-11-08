import type { Variants } from "framer-motion";

export const zoomIn = (scale: number, duration: number): Variants => ({
  hidden: {
    opacity: 0,
    scale,
    transition: {
      duration,
      ease: "easeOut" as const,
    },
  },
  show: {
    opacity: 1,
    scale: 1,
    transition: {
      duration,
      ease: "easeOut" as const,
    },
  },
});

export const fadeIn: Variants = {
  hidden: {
    opacity: 0,
    transition: {
      duration: 0.15,
      type: "tween" as const,
      ease: "easeIn" as const,
    },
  },
  show: {
    opacity: 1,
    transition: {
      duration: 0.15,
      type: "tween" as const,
      ease: "easeIn" as const,
    },
  },
};

export const slideIn = (
  direction: "up" | "down" | "left" | "right",
  type: "tween" | "spring",
  duration: number
): Variants => ({
  hidden: {
    x: direction === "left" ? "-100%" : direction === "right" ? "100%" : 0,
    y: direction === "up" ? "100%" : direction === "down" ? "-100%" : 0,
    opacity: 0,
    transition: {
      duration,
      type,
      ease: "easeOut" as const,
    },
  },
  show: {
    x: 0,
    y: 0,
    opacity: 1,
    transition: {
      type,
      duration,
      ease: "easeInOut" as const,
    },
  },
});
