"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { nav } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";

/* Sticky header: transparent over the top of the page (light text over the dark
   home hero), solid white with a hairline once scrolled or opened.
   Enterprise Architecture and Services open a dropdown (hover, focus, click; Esc closes).
   The current section is marked with a brand-blue rule under its link. */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setMobile(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const items = nav.filter((n) => n.label !== "Home" && n.label !== "Contact");
  const enter = (l: string) => {
    if (timer.current) clearTimeout(timer.current);
    setOpen(l);
  };
  const leave = () => (timer.current = setTimeout(() => setOpen(null), 120));
  const active = items.find((n) => n.label === open);
  const solid = scrolled || open || mobile;
  const dark = pathname === "/" && !solid;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300 ${
        solid ? "border-b border-hair bg-white" : "border-b border-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6 sm:px-10">
        <Logo tone={dark ? "light" : "dark"} />

        <nav aria-label="Primary" className="hidden lg:block" onMouseLeave={leave}>
          <ul className="flex items-center gap-7">
            {items.map((item) => {
              const act = pathname.startsWith(item.href);
              const tone = dark ? (act ? "text-white" : "text-white/70 hover:text-white") : act ? "text-ink" : "text-ink-2/80 hover:text-ink";
              return (
                <li key={item.label} onMouseEnter={() => (item.children ? enter(item.label) : setOpen(null))} className="flex items-center">
                  <Link
                    href={item.href}
                    aria-current={act ? "page" : undefined}
                    className={`relative py-1 text-[0.875rem] transition-colors ${tone} ${
                      act ? "after:absolute after:inset-x-0 after:-bottom-[19px] after:h-[2px] after:bg-brand" : ""
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <button
                      type="button"
                      aria-label={`${item.label} menu`}
                      aria-expanded={open === item.label}
                      onClick={() => setOpen(open === item.label ? null : item.label)}
                      onFocus={() => enter(item.label)}
                      className={`ml-0.5 rounded p-0.5 ${dark ? "text-white/60" : "text-mute"}`}
                    >
                      <ChevronDown aria-hidden className={`h-3.5 w-3.5 transition-transform ${open === item.label ? "rotate-180" : ""}`} />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>

          <AnimatePresence>
            {active?.children && (
              <motion.div
                key={active.label}
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                onMouseEnter={() => enter(active.label)}
                className="absolute inset-x-0 top-full border-b border-hair bg-white shadow-[0_24px_48px_-24px_rgba(11,13,18,0.18)]"
              >
                <div className="mx-auto grid max-w-[1200px] grid-cols-[1fr_2fr] gap-12 px-10 py-10">
                  <div>
                    <p className="font-display text-2xl font-semibold tracking-tight">{active.label}</p>
                    <Link href={active.href} className="mt-3 inline-block text-sm text-accent hover:underline">
                      Overview
                    </Link>
                  </div>
                  <ul className="grid grid-cols-2 gap-x-10 gap-y-5">
                    {active.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className="group block">
                          <span className="font-medium text-ink group-hover:text-accent">{c.label}</span>
                          <span className="mt-0.5 block text-sm leading-snug text-mute">{c.description}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
            className={`hidden rounded-lg px-4 py-2 text-[0.875rem] font-medium transition-colors active:scale-[0.98] sm:inline-flex ${
              dark ? "bg-white text-ink hover:bg-white/85" : "bg-ink text-white hover:bg-ink/85"
            }`}
          >
            Request a consultation
          </Link>
          <button
            type="button"
            className={`rounded-lg p-2 lg:hidden ${dark ? "text-white" : "text-ink"}`}
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            onClick={() => setMobile((m) => !m)}
          >
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-white px-6 pb-10 pt-4 lg:hidden"
          >
            <ul>
              {nav.map((item, i) => (
                <motion.li key={item.label} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.03 * i }} className="border-b border-hair">
                  <Link
                    href={item.href}
                    aria-current={(item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)) ? "page" : undefined}
                    className="block py-4 font-display text-2xl font-semibold tracking-tight aria-[current=page]:text-brand"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link href="/contact" className="mt-8 flex w-full items-center justify-center rounded-lg bg-ink px-5 py-4 font-medium text-white">
              Request a consultation
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
