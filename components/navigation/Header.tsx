"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import { nav, type NavItem } from "@/lib/site";
import { Logo } from "@/components/ui/Logo";

/* Sticky header. Transparent over the dark page heroes, solid paper once scrolled.
   EA and Services open a mega-menu (hover, focus or click; Esc closes). */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobile ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobile]);

  const solid = (scrolled || open !== null) && !mobile;
  const isActive = (item: NavItem) => (item.href === "/" ? pathname === "/" : pathname.startsWith(item.href));

  const enter = (label: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 140);
  };

  const active = nav.find((n) => n.label === open);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 ${
        solid ? "border-b border-line bg-paper/92 shadow-[0_8px_30px_-20px_rgb(8_21_38/0.35)] backdrop-blur-md" : mobile ? "border-b border-white/10 bg-ink-950" : "border-b border-transparent"
      } ${solid ? "" : "on-dark"}`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-ink-900">
        Skip to content
      </a>
      <div className="mx-auto flex h-[4.5rem] max-w-[1320px] items-center justify-between gap-6 px-5 sm:px-8">
        <Logo tone={solid ? "dark" : "light"} />

        <nav aria-label="Primary" className="hidden xl:block" onMouseLeave={leave}>
          <ul className="flex items-center gap-1">
            {nav.slice(1).map((item) => {
              const act = isActive(item);
              const base = `relative inline-flex items-center gap-1 rounded-full px-3 py-2 text-[0.9rem] transition-colors ${
                solid ? (act ? "text-brand-700" : "text-ink-800 hover:text-brand-600") : act ? "text-white" : "text-ink-200 hover:text-white"
              }`;
              return (
                <li key={item.label} onMouseEnter={() => (item.children ? enter(item.label) : setOpen(null))}>
                  {item.children ? (
                    <div className="flex items-center">
                      <Link href={item.href} className={base} aria-current={act ? "page" : undefined}>
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        aria-label={`${item.label} menu`}
                        aria-expanded={open === item.label}
                        aria-controls="mega-menu"
                        onClick={() => setOpen(open === item.label ? null : item.label)}
                        onFocus={() => enter(item.label)}
                        className={`-ml-2 rounded-full p-1 ${solid ? "text-ink-700" : "text-ink-300"}`}
                      >
                        <ChevronDown aria-hidden className={`h-3.5 w-3.5 transition-transform ${open === item.label ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                  ) : (
                    <Link href={item.href} className={base} aria-current={act ? "page" : undefined}>
                      {item.label}
                    </Link>
                  )}
                  {act && <span aria-hidden className={`mx-auto block h-px w-4 ${solid ? "bg-brand-600" : "bg-signal-400"}`} />}
                </li>
              );
            })}
          </ul>

          <AnimatePresence>
            {active?.children && (
              <motion.div
                id="mega-menu"
                key={active.label}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => enter(active.label)}
                className="absolute inset-x-0 top-full border-b border-line bg-paper shadow-[0_30px_60px_-30px_rgb(8_21_38/0.35)]"
              >
                <div className="mx-auto grid max-w-[1320px] grid-cols-[280px_1fr] gap-10 px-8 py-9">
                  <div className="border-r border-line pr-10">
                    <p className="eyebrow text-brand-600">{active.label}</p>
                    <p className="mt-3 font-display text-xl font-semibold leading-snug text-ink-900">
                      {active.label === "Services"
                        ? "Seven ways we help enterprises align business and technology."
                        : "What Enterprise Architecture connects — and why it matters."}
                    </p>
                    <Link href={active.href} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-700 hover:text-brand-600">
                      View overview <ArrowRight aria-hidden className="h-4 w-4" />
                    </Link>
                  </div>
                  <ul className={`grid gap-x-8 gap-y-1 ${active.children.length > 4 ? "grid-cols-3" : "grid-cols-2"}`}>
                    {active.children.map((c, i) => (
                      <li key={c.href}>
                        <Link href={c.href} className="group block rounded-lg p-3 transition-colors hover:bg-white">
                          <span className="flex items-baseline gap-2">
                            <span className="font-mono text-[0.7rem] text-ink-400">{String(i + 1).padStart(2, "0")}</span>
                            <span className="font-medium text-ink-900 group-hover:text-brand-700">{c.label}</span>
                          </span>
                          <span className="mt-1 block pl-7 text-sm leading-snug text-slate">{c.description}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className={`hidden rounded-full px-4 py-2.5 text-sm font-medium transition-colors sm:inline-flex ${
              solid ? "bg-brand-600 text-white hover:bg-brand-700" : "bg-white text-ink-900 hover:bg-signal-300"
            }`}
          >
            Discuss Your Architecture
          </Link>
          <button
            type="button"
            className={`rounded-full p-2 xl:hidden ${solid ? "text-ink-900" : "text-white"}`}
            aria-label={mobile ? "Close menu" : "Open menu"}
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            onClick={() => setMobile((m) => !m)}
          >
            {mobile ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobile && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[4.5rem] bottom-0 overflow-y-auto bg-ink-950 xl:hidden on-dark"
          >
            <nav aria-label="Mobile" className="blueprint-grid min-h-full px-5 pb-12 pt-6 sm:px-8">
              <ul className="divide-y divide-white/10">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.03 * i, duration: 0.3 }}
                    className="py-1"
                  >
                    <Link href={item.href} className="flex items-center justify-between py-3 font-display text-xl text-white">
                      <span>
                        <span className="mr-3 font-mono text-xs text-ink-400">{String(i).padStart(2, "0")}</span>
                        {item.label}
                      </span>
                      <ArrowRight aria-hidden className="h-4 w-4 text-ink-400" />
                    </Link>
                    {item.children && (
                      <ul className="mb-3 grid grid-cols-1 gap-1 pl-8 sm:grid-cols-2">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className="block py-1.5 text-sm text-ink-300 hover:text-white">
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </motion.li>
                ))}
              </ul>
              <Link href="/contact" className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 font-medium text-ink-900">
                Discuss Your Architecture <ArrowRight aria-hidden className="h-4 w-4" />
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
