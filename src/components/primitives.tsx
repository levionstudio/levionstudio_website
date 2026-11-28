import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const Container = ({ className, children }: { className?: string; children: ReactNode }) => (
  <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>
);

export const Eyebrow = ({ className, children }: { className?: string; children: ReactNode }) => (
  <p className={cn("text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground", className)}>{children}</p>
);

export const SectionTitle = ({ className, children }: { className?: string; children: ReactNode }) => (
  <h2
    className={cn(
      "mt-4 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance md:text-5xl",
      className,
    )}
  >
    {children}
  </h2>
);

/**
 * Gold highlighter swipe behind a word — the site's signature, borrowed from the gold in the logo.
 * The swipe draws in left-to-right the first time it scrolls into view.
 */
export const Mark = ({ children, delay = 0.2 }: { children: ReactNode; delay?: number }) => (
  <span className="relative inline-block whitespace-nowrap">
    <motion.span
      aria-hidden
      className="absolute inset-x-[-0.06em] bottom-[0.06em] top-[0.42em] -z-10 origin-left -skew-x-6 rounded-[0.08em] bg-primary"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.6, delay, ease: [0.65, 0, 0.35, 1] }}
    />
    {children}
  </span>
);
