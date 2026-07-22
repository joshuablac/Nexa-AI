import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";
import WaitlistForm from "@/components/WaitlistForm";

export const metadata: Metadata = {
  title: "Join the waitlist — Nexara",
  description: "Get early access to Nexara's AI agent platform.",
};

const PERKS = [
  { icon: "🚀", text: "Priority onboarding when your cohort opens" },
  { icon: "🏷", text: "Locked-in early-access pricing, forever" },
  { icon: "🎁", text: "Free Pro trial extended to 30 days" },
  { icon: "🗣", text: "Direct line to shape the roadmap" },
];

export default function WaitlistPage() {
  return (
    <main className="relative min-h-screen overflow-hidden pt-32">
      <div className="absolute inset-0 -z-10">
        <img src="/images/waitlist-bg.jpg" alt="" className="h-full w-full object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#06060a]/40 via-[#06060a]/70 to-[#06060a]" />
      </div>

      <section className="relative mx-auto grid max-w-6xl gap-14 px-6 pb-28 sm:px-8 md:grid-cols-[1fr_1.1fr] md:items-start">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-violet-300/70">Early access</span>
          <h1 className="font-display mt-4 text-[clamp(2.1rem,5vw,3.4rem)] font-semibold leading-tight text-white">
            Be first to put agents to work.
          </h1>
          <p className="mt-5 max-w-md text-white/55">
            We're onboarding teams in small cohorts to keep quality high. Join the waitlist and
            we'll reach out with next steps — usually within days, not months.
          </p>

          <ul className="mt-9 space-y-4">
            {PERKS.map((p) => (
              <li key={p.text} className="flex items-center gap-3 text-sm text-white/75">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lg">
                  {p.icon}
                </span>
                {p.text}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex -space-x-3">
            {["A", "B", "C", "D", "E"].map((l, i) => (
              <span
                key={l}
                style={{ zIndex: 5 - i }}
                className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#06060a] bg-gradient-to-br from-violet-500 to-cyan-400 text-xs font-bold text-black"
              >
                {l}
              </span>
            ))}
            <span className="ml-4 flex items-center text-xs text-white/40">
              joined in the last 24 hours
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <WaitlistForm />
        </Reveal>
      </section>
    </main>
  );
}
