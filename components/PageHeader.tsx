import type { ReactNode } from "react";
import type { ArtKind } from "@/content/categories";
import { Art } from "./Art";

/** The dark opening shared by inner pages, so the navigation always sits on black. */
export function PageHeader({ title, intro, art, children }: { title: string; intro?: string; art?: ArtKind; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-black text-soft">
      <div aria-hidden className="orb -right-[12%] -top-[30%] size-[720px] bg-[radial-gradient(circle,rgb(128_27_58/0.5),transparent_65%)]" />
      <div className={`wrap relative grid items-end gap-12 pt-40 pb-16 lg:pt-52 lg:pb-24 ${art ? "lg:grid-cols-[1.55fr_1fr]" : ""}`}>
        <div>
          <h1 className="h-xl max-w-[15ch]"><span className="line"><span style={{ "--i": 0 } as React.CSSProperties}>{title}</span></span></h1>
          {intro && <p className="fade mt-7 max-w-[56ch] text-lg text-soft/75" style={{ "--d": "0.35s" } as React.CSSProperties}>{intro}</p>}
          {children && <div className="fade mt-9" style={{ "--d": "0.5s" } as React.CSSProperties}>{children}</div>}
        </div>
        {art && <div className="group fade hidden lg:block"><Art kind={art} className="w-full text-wine brightness-125" /></div>}
      </div>
    </section>
  );
}
