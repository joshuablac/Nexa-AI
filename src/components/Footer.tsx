import { TransitionLink } from "./PageTransition";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#040406] px-6 py-14">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 via-fuchsia-400 to-cyan-400 font-display text-sm font-bold text-black">
              N
            </span>
            <span className="font-display text-[15px] font-semibold text-white">Nexara</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
            The AI agent operating system for teams who want work done — not another dashboard to babysit.
          </p>
        </div>

        <div>
          <p className="font-display text-xs uppercase tracking-[0.2em] text-white/40">Product</p>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li><TransitionLink href="/platform" className="hover:text-white">Platform</TransitionLink></li>
            <li><TransitionLink href="/agents" className="hover:text-white">Agents</TransitionLink></li>
            <li><TransitionLink href="/pricing" className="hover:text-white">Pricing</TransitionLink></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-xs uppercase tracking-[0.2em] text-white/40">Company</p>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li><TransitionLink href="/waitlist" className="hover:text-white">Join waitlist</TransitionLink></li>
            <li><a href="#" data-cursor="hover" className="hover:text-white">Careers</a></li>
            <li><a href="#" data-cursor="hover" className="hover:text-white">Contact</a></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-xs uppercase tracking-[0.2em] text-white/40">Follow</p>
          <ul className="mt-4 space-y-3 text-sm text-white/60">
            <li><a href="#" data-cursor="hover" className="hover:text-white">X / Twitter</a></li>
            <li><a href="#" data-cursor="hover" className="hover:text-white">LinkedIn</a></li>
            <li><a href="#" data-cursor="hover" className="hover:text-white">GitHub</a></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-white/30 sm:flex-row">
        <p>© {new Date().getFullYear()} Nexara Labs. All rights reserved.</p>
        <p>Built for agents that never sleep.</p>
      </div>
    </footer>
  );
}
