"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/lib/data";

const links = [
  { label: "Home", href: "#home" },
  { label: "Works", href: "#works" },
  { label: "Bio", href: "#bio" },
  { label: "Certs", href: "#certs" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all ${scrolled ? "border-line/80 bg-paper/80 backdrop-blur-xl" : "border-transparent bg-transparent"}`}>
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="group relative py-2 text-sm font-medium text-ink/70 transition hover:text-ink focus:outline-none focus:ring-2 focus:ring-gold/60">
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <a href="#contact" className="hidden rounded-full border border-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-ink transition hover:bg-gold hover:text-white focus:outline-none focus:ring-2 focus:ring-gold/60 sm:inline-flex">
            Contact Me
          </a>
          <a href="#home" aria-label="Darsh Srivastava home" className="font-mono text-lg tracking-[-0.08em] text-ink transition hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold/60">
            {site.monogram}
          </a>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((v) => !v)} className="inline-flex rounded-full p-2 text-ink hover:bg-black/5 focus:outline-none focus:ring-2 focus:ring-gold/60 md:hidden">
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-line bg-paper px-5 py-6 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-base text-ink/75 hover:bg-black/[0.03] hover:text-ink focus:outline-none focus:ring-2 focus:ring-gold/60">
                {link.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setOpen(false)} className="mt-3 w-full rounded-full border border-gold px-5 py-3 text-center text-xs font-semibold uppercase tracking-[0.18em] text-ink transition hover:bg-gold hover:text-white focus:outline-none focus:ring-2 focus:ring-gold/60">
              Contact Me
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
