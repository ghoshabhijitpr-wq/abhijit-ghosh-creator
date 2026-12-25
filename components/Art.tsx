import type { CSSProperties } from "react";
import type { ArtKind } from "@/content/categories";

const r = (n: number) => Math.round(n * 100) / 100;
const m = (v: string) => ({ "data-m": "", style: { "--m": v } as CSSProperties });
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** One drawing per subject, all built from the same bars as the hero sculpture. */
export function Art({ kind, className = "" }: { kind: ArtKind; className?: string }) {
  return (
    <svg viewBox="0 0 400 300" className={`art ${className}`} fill="currentColor" aria-hidden preserveAspectRatio="xMidYMid meet">
      {draw[kind]()}
    </svg>
  );
}

const draw: Record<ArtKind, () => React.ReactNode> = {
  // Compounding: each column is the last one multiplied, not added to
  finance: () =>
    range(13).map((i) => {
      const h = r(14 * 1.265 ** i * 0.92);
      return <rect key={i} x={32 + i * 26} y={r(280 - Math.min(h, 262))} width="17" height={r(Math.min(h, 262))} opacity={r(0.2 + i * 0.065)} {...m(`translateY(${-i}px)`)} />;
    }),
  // A dense rotation around one empty centre
  ai: () =>
    range(36).map((i) => (
      <g key={i} transform={`translate(200 150) rotate(${i * 10})`}>
        <rect x={42 + (i % 3) * 14} y="-2.5" width={88 - (i % 3) * 22} height="5" opacity={r(0.3 + (i % 3) * 0.33)} data-m="" style={{ "--m": `translateX(${(i % 3) * 8 - 6}px)`, transformOrigin: "0 0" } as CSSProperties} />
      </g>
    )),
  // Small streams joining a larger one
  income: () => (
    <>
      {range(7).map((i) => (
        <path key={i} d={`M20 ${24 + i * 42} H${110 + Math.abs(3 - i) * 8} C 220 ${24 + i * 42}, 190 150, 290 150`} fill="none" stroke="currentColor" strokeWidth={3 + (i % 3) * 3} opacity={r(0.3 + (i % 4) * 0.17)} {...m(`translateX(${(i % 2) * 8 + 4}px)`)} />
      ))}
      <rect x="284" y="135" width="96" height="30" {...m("translateX(8px)")} />
    </>
  ),
  // A calendar being kept
  discipline: () =>
    range(70).map((i) => {
      const x = i % 10, y = Math.floor(i / 10), kept = i < 47 && i !== 13 && i !== 26;
      return <rect key={i} x={36 + x * 33.5} y={22 + y * 37.5} width="25" height="29" opacity={kept ? r(0.45 + (i / 47) * 0.55) : 0.13} {...m(kept ? "none" : "scale(0.99)")} />;
    }),
  // Widening arcs
  growth: () =>
    range(9).map((i) => {
      const R = 26 + i * 27;
      return <path key={i} d={`M${r(200 - R * 0.77)} 282 A ${r(R * 0.77)} ${R} 0 0 1 ${r(200 + R * 0.77)} 282`} fill="none" stroke="currentColor" strokeWidth={r(2 + i * 1.15)} opacity={r(1 - i * 0.085)} {...m(`translateY(${-i * 1.2}px)`)} />;
    }),
  // Stacked working layers
  digital: () =>
    range(6).map((i) => (
      <path key={i} d={`M200 ${150 - i * 26} L350 ${215 - i * 26} L200 ${280 - i * 26} L50 ${215 - i * 26} Z`} fillOpacity={i === 5 ? 1 : 0.14} stroke="currentColor" strokeWidth="1.5" opacity={r(0.4 + i * 0.12)} {...m(`translateY(${(2.5 - i) * 5}px)`)} />
    )),
};
