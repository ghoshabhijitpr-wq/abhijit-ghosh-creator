"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { Mark } from "./Brand";

export function Nav() {
  const path = usePathname();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const isActive = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));

  useEffect(() => {
    const f = () => setSolid(scrollY > 24);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, []);

  useEffect(() => setOpen(false), [path]);

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const wide = matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { close(); toggle.current?.focus(); }
      if (e.key !== "Tab") return;
      const items = [toggle.current!, ...panel.current!.querySelectorAll<HTMLElement>("a")];
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); items.at(-1)!.focus(); }
      else if (!e.shiftKey && i === items.length - 1) { e.preventDefault(); items[0].focus(); }
    };
    addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", key); wide.removeEventListener("change", close); };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 text-soft">
        <div aria-hidden className={`glass absolute inset-0 -z-10 border-b border-soft/10 transition-opacity duration-500 ${solid && !open ? "opacity-100" : "opacity-0"}`} />
        <div className={`wrap flex items-center justify-between gap-6 transition-[height] duration-500 ease-out ${solid ? "h-[68px]" : "h-[88px]"}`}>
          <Link href="/" className="flex min-h-11 items-center gap-2.5 font-display text-[1.05rem] font-semibold tracking-tight whitespace-nowrap">
            <Mark className="size-8" />
            {site.name}
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={isActive(n.href) ? "page" : undefined} className="group relative px-3 py-3 text-[0.94rem] font-medium whitespace-nowrap text-soft/75 transition-colors hover:text-soft aria-[current]:text-soft">
                {n.label}
                <span className="absolute inset-x-3 bottom-2 h-0.5 origin-left scale-x-0 bg-wine transition-transform duration-500 ease-out group-hover:scale-x-100 group-aria-[current]:scale-x-100" />
              </Link>
            ))}
          </nav>
          <Link href="/resources" className="btn btn-primary hidden min-h-11 px-5 lg:inline-flex">Explore Resources</Link>
          <button ref={toggle} type="button" className="relative -mr-2 size-12 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            <span className={`absolute left-3 h-0.5 w-6 bg-current transition-all duration-400 ${open ? "top-[23px] rotate-45" : "top-[19px]"}`} />
            <span className={`absolute left-3 h-0.5 w-6 bg-current transition-all duration-400 ${open ? "top-[23px] -rotate-45" : "top-[27px]"}`} />
          </button>
        </div>
      </header>
      <AnimatePresence>
        {open && (
          <motion.div ref={panel} id="mobile-menu" role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-black px-5 pt-28 pb-8 text-soft lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <nav aria-label="Mobile">
              {nav.map((n, i) => (
                <motion.div key={n.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <Link href={n.href} onClick={() => setOpen(false)} aria-current={isActive(n.href) ? "page" : undefined} className="block border-b border-soft/12 py-3.5 font-display text-[1.65rem] font-semibold tracking-tight">{n.label}</Link>
                </motion.div>
              ))}
            </nav>
            <Link href="/resources" onClick={() => setOpen(false)} className="btn btn-primary mt-8 w-full">Explore Resources</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
