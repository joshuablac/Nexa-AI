"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { TransitionLink } from "./PageTransition";

const LINKS = [
  { href: "/platform", label: "Platform" },
  { href: "/agents", label: "Agents" },
  { href: "/pricing", label: "Pricing" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="fixed inset-x-0 top-0 z-[500] flex justify-center px-4 pt-4">
      <motion.nav
        animate={{
          width: scrolled ? "min(880px, 94vw)" : "min(1080px, 96vw)",
          paddingTop: scrolled ? 8 : 14,
          paddingBottom: scrolled ? 8 : 14,
        }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="card-glass flex items-center justify-between rounded-full px-5 shadow-[0_10px_40px_rgba(0,0,0,0.35)]"
      >
        <TransitionLink href="/" className="flex items-center gap-2" label="Home">
          <span className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-400 to-cyan-400 font-display text-sm font-bold text-black">
            N
          </span>
          <span className="font-display text-[15px] font-semibold tracking-tight text-white">
            Nexara
          </span>
        </TransitionLink>

        <div className="hidden items-center gap-1 md:flex">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <TransitionLink
                key={link.href}
                href={link.href}
                label={link.label}
                className="relative rounded-full px-4 py-2 text-sm text-white/70 transition-colors hover:text-white"
              >
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className="relative">{link.label}</span>
              </TransitionLink>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <TransitionLink
            href="/waitlist"
            label="Waitlist"
            className="hidden rounded-full bg-white px-4 py-2 text-sm font-semibold text-black transition-transform hover:scale-105 sm:block"
          >
            Join waitlist
          </TransitionLink>
          <button
            data-cursor="hover"
            onClick={() => setOpen((v) => !v)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-white md:hidden"
            aria-label="Toggle menu"
          >
            <div className="flex flex-col gap-1">
              <span className={`h-[1.5px] w-4 bg-white transition-transform ${open ? "translate-y-[3px] rotate-45" : ""}`} />
              <span className={`h-[1.5px] w-4 bg-white transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </div>
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="card-glass absolute left-4 right-4 top-[74px] flex flex-col gap-1 rounded-3xl p-3 md:hidden"
          >
            {LINKS.map((link) => (
              <TransitionLink
                key={link.href}
                href={link.href}
                label={link.label}
                className="rounded-2xl px-4 py-3 text-sm text-white/80 hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </TransitionLink>
            ))}
            <TransitionLink
              href="/waitlist"
              label="Waitlist"
              className="mt-1 rounded-2xl bg-white px-4 py-3 text-center text-sm font-semibold text-black"
            >
              Join waitlist
            </TransitionLink>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
