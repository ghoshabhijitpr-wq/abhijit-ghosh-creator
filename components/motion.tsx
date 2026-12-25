"use client";
import { MotionConfig, motion, useMotionValue, useScroll, useSpring, useTransform, useReducedMotion, type MotionValue } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

export const Motion = ({ children }: { children: ReactNode }) => <MotionConfig reducedMotion="user">{children}</MotionConfig>;

/** One quiet entrance as a block scrolls into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div data-reveal className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -8% 0px" }} transition={{ duration: 1, delay, ease }}>
      {children}
    </motion.div>
  );
}

/** Heading that rises out of its own baseline, word by word. Screen readers get one clean sentence. */
export function RevealText({ text, className = "", as: Tag = "h2" }: { text: string; className?: string; as?: "h2" | "p" }) {
  return (
    <Tag className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden initial="a" whileInView="b" viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ staggerChildren: 0.055 }}>
        {text.split(" ").map((w, i) => (
          <span key={i}>
            <span className="inline-block overflow-hidden pb-[0.16em] -mb-[0.16em] align-top">
              <motion.span data-reveal className="inline-block" variants={{ a: { y: "115%" }, b: { y: 0 } }} transition={{ duration: 1, ease }}>{w}</motion.span>
            </span>{" "}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/** Pulls a button slightly toward a mouse pointer. Does nothing on touch or with reduced motion. */
export function Magnetic({ children }: { children: ReactNode }) {
  const still = useReducedMotion();
  const x = useSpring(0, { stiffness: 180, damping: 16 });
  const y = useSpring(0, { stiffness: 180, damping: 16 });
  return (
    <motion.span
      className="inline-block max-sm:w-full"
      style={{ x, y }}
      onPointerMove={(e) => {
        if (still || e.pointerType !== "mouse") return;
        const b = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - b.left - b.width / 2) * 0.16);
        y.set((e.clientY - b.top - b.height / 2) * 0.24);
      }}
      onPointerLeave={() => { x.set(0); y.set(0); }}
    >
      {children}
    </motion.span>
  );
}

const STEPS = 22;
/** The hero form in plan view. It opens as the reader scrolls. */
export function Unfold({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.95", "center 0.45"] });
  const live = useSpring(scrollYProgress, { stiffness: 70, damping: 24 });
  const full = useMotionValue(1);
  return (
    <div ref={ref} className={className} aria-hidden>
      <svg viewBox="-200 -200 400 400" className="w-full overflow-visible">
        {Array.from({ length: STEPS }, (_, i) => <Blade key={i} i={i} p={still ? full : live} />)}
      </svg>
    </div>
  );
}
function Blade({ i, p }: { i: number; p: MotionValue<number> }) {
  const rotate = useTransform(p, [0, 1], [-90, -90 + i * (340 / STEPS)]);
  const ref = useRef<SVGGElement>(null);
  useEffect(() => {
    const set = (v: number) => ref.current?.setAttribute("transform", `rotate(${v})`);
    set(rotate.get());
    return rotate.on("change", set);
  }, [rotate]);
  const len = Math.round(34 * 1.075 ** i * 10) / 10;
  return (
    <g ref={ref} transform="rotate(-90)">
      <rect x="34" y="-7" width={len} height="14" fill={i % 4 === 3 ? "#171717" : "#801b3a"} opacity={Math.round((0.25 + (i / STEPS) * 0.75) * 100) / 100} />
    </g>
  );
}
