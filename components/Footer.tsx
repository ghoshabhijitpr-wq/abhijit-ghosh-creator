import Link from "next/link";
import { disclaimer, site } from "@/content/site";
import { Mark } from "./Brand";

const groups: [string, [string, string][]][] = [
  ["Explore", [["Learning Hub", "/learn"], ["Digital Products", "/products"], ["Free Resources", "/resources"], ["Videos", "/#watch"]]],
  ["Connect", [["About", "/about"], ["Brand Collaborations", "/collaborate"], ["Contact", "/contact"]]],
  ["Policies", [["Privacy Policy", "/privacy"], ["Terms and Conditions", "/terms"], ["Refund Policy", "/refunds"], ["Educational Disclaimer", "/disclaimer"]]],
];
const socials = Object.entries({ YouTube: site.social.youtube, Instagram: site.social.instagram, LinkedIn: site.social.linkedin }).filter((s): s is [string, string] => Boolean(s[1]));

export function Footer() {
  return (
    <footer className="bg-black text-soft">
      <div className="wrap pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1.25fr_2fr]">
          <div>
            <Link href="/" className="inline-flex items-center gap-3 font-display text-2xl font-semibold tracking-tight"><Mark className="size-11" />{site.name}</Link>
            <p className="mt-5 max-w-[34ch] text-soft/70">{site.footerBlurb}</p>
            <a href={`mailto:${site.email}`} className="link mt-6 inline-block font-semibold break-all">{site.email}</a>
            <ul className="mt-5 flex flex-wrap gap-x-6">
              {socials.map(([n, u]) => <li key={n}><a href={u} target="_blank" rel="noreferrer" className="inline-block py-2 text-soft/75 hover:text-soft">{n}</a></li>)}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            {groups.map(([title, links]) => (
              <nav key={title} aria-label={title}>
                <p className="font-display font-semibold">{title}</p>
                <ul className="mt-3">
                  {links.map(([l, h]) => <li key={h}><Link href={h} className="inline-block py-1.5 text-[0.95rem] text-soft/70 transition-colors hover:text-soft">{l}</Link></li>)}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-5 border-t border-soft/15 pt-7 text-[0.875rem] text-soft/65 lg:flex-row lg:items-start lg:justify-between">
          <p className="max-w-[86ch]">{disclaimer}</p>
          <p className="shrink-0">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
