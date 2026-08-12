import { useCallback } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import type { CSSProperties, MouseEvent, ReactNode } from "react";

/** Animated ambient background: parallax aurora blobs + drifting grid. */
export function Backdrop() {
  const { scrollYProgress } = useScroll();
  const slow = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fast = useTransform(scrollYProgress, [0, 1], ["0%", "-22%"]);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="grid-veil absolute inset-0 opacity-60" />
      {/* The blob itself owns the drift keyframes, so parallax lives on a wrapper —
          an inline transform would be overridden by the running animation. */}
      <motion.div style={{ y: slow }} className="absolute left-[-10%] top-[-12%] size-[42rem]">
        <div className="aurora-blob inset-0 opacity-25" style={{ background: "var(--accent)" }} />
      </motion.div>
      <motion.div style={{ y: fast }} className="absolute right-[-15%] top-[20%] size-[34rem]">
        <div
          className="aurora-blob inset-0 opacity-[0.18]"
          style={{ background: "var(--primary)", animationDelay: "-6s" }}
        />
      </motion.div>
      <motion.div style={{ y: slow }} className="absolute bottom-[-10%] left-[30%] size-[38rem]">
        <div
          className="aurora-blob inset-0 opacity-[0.14]"
          style={{ background: "var(--accent)", animationDelay: "-12s" }}
        />
      </motion.div>
    </div>
  );
}

/** Card wrapper with cursor-following spotlight + hover lift. */
export function SpotlightCard({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const onMove = useCallback((e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }, []);

  return (
    <div onMouseMove={onMove} style={style} className={`surface spotlight lift ${className}`}>
      {children}
    </div>
  );
}
