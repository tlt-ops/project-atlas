"use client";

import { motion } from "framer-motion";

import { cn } from "@/lib/utils";

export function AnimatedSection({
  children,
  className,
  delay = 0,
  variant = "rise"
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "rise" | "fade" | "scale" | "slide";
}) {
  const variants = {
    rise: { opacity: 0, y: 32 },
    fade: { opacity: 0 },
    scale: { opacity: 0, scale: 0.97 },
    slide: { opacity: 0, x: -28 }
  };

  return (
    <motion.div
      className={className}
      initial={variants[variant]}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.65, delay, ease: [0.21, 1, 0.31, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCard({
  children,
  className,
  delay = 0,
  variant = "lift"
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: "lift" | "tilt" | "fade";
}) {
  const initial = {
    lift: { opacity: 0, y: 20 },
    tilt: { opacity: 0, y: 18, rotateX: 4 },
    fade: { opacity: 0 }
  }[variant];

  return (
    <motion.div
      className={cn("magnetic-card", className)}
      initial={initial}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
