"use client";
import { asset } from "@/lib/url";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Loads the 3D scene after the page is readable. A still picture stands in without WebGL or with reduced motion. */
export function Sculpture({ className = "" }: { className?: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"wait" | "live" | "still">("wait");

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return setMode("still");
    // A fresh canvas each time: a disposed WebGL canvas can't be reused.
    const canvas = document.createElement("canvas");
    canvas.className = "absolute inset-0 size-full";
    let stop: (() => void) | undefined, gone = false;
    import("./sculpture-scene")
      .then(({ mountSculpture }) => {
        if (gone || !host.current) return;
        host.current.append(canvas);
        stop = mountSculpture(canvas, host.current, () => { stop?.(); stop = undefined; canvas.remove(); setMode("still"); });
        setMode("live");
      })
      .catch(() => { canvas.remove(); if (!gone) setMode("still"); });
    return () => { gone = true; stop?.(); canvas.remove(); };
  }, []);

  return (
    <div ref={host} aria-hidden className={`${className} transition-opacity duration-1000 ${mode === "wait" ? "opacity-0" : "opacity-100"}`}>
      {mode === "still" && <Image src={asset("/sculpture.webp")} alt="" fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-contain" />}
    </div>
  );
}
