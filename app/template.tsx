"use client";
import { motion } from "motion/react";
import { useEffect, type ReactNode } from "react";

// The first page paints at once. Only later navigations fade in.
let first = true;

export default function Template({ children }: { children: ReactNode }) {
  useEffect(() => { first = false; }, []);
  return <motion.div initial={first ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.55, ease: "easeOut" }}>{children}</motion.div>;
}
