"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";
import { TransitionLink } from "../PageTransition";

const HeroScene = dynamic(() => import("../HeroScene"), { ssr: false });

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden">
      <motion.div
        style={{ scale }}
        className="absolute inset-0 -z-10 bg-radial from-purple-900/30 via-[#06060a]/80 to-[#06060a]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.15)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06060a]/50 via-[#06060a]/30 to-[#06060a]" />
      </motion.div>

      <div className="absolute inset-0 -z-[5]">
        <HeroScene />
      </div>

      <motion.div style={{ y, opacity }} className="mx-auto w-full max-w-6xl px-6 pt-24 sm:px-8">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.2em] text-white/70 backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Now boarding early access agents
          </span>

          <h1 className="font-display max-w-3xl text-[clamp(2.6rem,7vw,5.4rem)] font-semibold leading-[1.02] tracking-tight text-white">
            Give it a goal.
            <br />
            <span className="text-gradient">Watch agents work.</span>
          </h1>

          <p className="max-w-xl text-lg leading-relaxed text-white/60">
            Nexara turns plain-English goals into autonomous AI agents that plan, execute, and
            report back — with a live dashboard so you always know what's happening, and never
            have to babysit a bot again.
          </p>

          <div className="mt-2 flex flex-wrap items-center gap-4">
            <TransitionLink
              href="/waitlist"
              label="Waitlist"
              className="group relative overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
            >
              Join the waitlist
            </TransitionLink>
            <TransitionLink
              href="/platform"
              label="Platform"
              className="group flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white/40"
            >
              See how it works
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="transition-transform group-hover:translate-x-1">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </TransitionLink>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-white/40">
            <span>1,200+ builders already in line</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>SOC2-minded from day one</span>
            <span className="h-1 w-1 rounded-full bg-white/20" />
            <span>40+ integrations</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-white/40"
      >
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="relative h-9 w-5 rounded-full border border-white/25">
          <span className="absolute left-1/2 top-1.5 h-1.5 w-1.5 -translate-x-1/2 animate-bounce rounded-full bg-white/60" />
        </span>
      </motion.div>
    </section>
  );
}
