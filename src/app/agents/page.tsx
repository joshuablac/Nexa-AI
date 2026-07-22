import type { Metadata } from "next";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { TransitionLink } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Agents & Analytics — Nexara",
  description: "Meet Nexara's specialist agents and the live analytics dashboard that tracks every run.",
};

const AGENTS = [
  { emoji: "🔎", name: "Scout", role: "Research agent", body: "Crawls the web and internal docs, summarizes findings, and cites every source." },
  { emoji: "✍️", name: "Draft", role: "Writing agent", body: "Turns raw findings into polished emails, reports, and replies in your brand voice." },
  { emoji: "🧮", name: "Ledger", role: "Ops & data agent", body: "Cleans spreadsheets, reconciles records, and keeps your systems of record honest." },
  { emoji: "🎧", name: "Relay", role: "Support agent", body: "Triages tickets, drafts responses, and escalates the ones that need a human touch." },
];

const METRICS = [
  { label: "Task success rate", value: "98.4%" },
  { label: "Avg. time saved / run", value: "42 min" },
  { label: "Avg. cost per task", value: "$0.06" },
  { label: "Active agents tracked", value: "10,400+" },
];

const DASHBOARD_FEATURES = [
  {
    title: "Real-time run tracing",
    body: "Watch each step an agent takes as it happens — the tool it called, the input, the output, and the reasoning behind it.",
  },
  {
    title: "Cost & performance analytics",
    body: "See exactly what every agent costs to run and how that trends over time, broken down by task type.",
  },
  {
    title: "Anomaly alerts",
    body: "Get pinged the moment an agent behaves outside its expected range — before it becomes a problem.",
  },
  {
    title: "Exportable audit trail",
    body: "Every decision is logged and exportable, so compliance and review are never a scramble.",
  },
];

export default function AgentsPage() {
  return (
    <main className="relative pt-32">
      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-6 pb-16 sm:px-8">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
            🔥 Fresh off the agents
          </span>
          <h1 className="font-display mt-5 max-w-3xl text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-tight text-white">
            Meet your agents. Trust their receipts.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/55">
            Every agent in Nexara reports into a single, live analytics dashboard — so autonomy
            never means a black box.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-14 overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
          <img src="/images/analytics-dashboard.jpg" alt="Live analytics dashboard for AI agents" className="w-full object-cover" />
        </Reveal>
      </section>

      {/* Metrics strip */}
      <section className="relative mx-auto max-w-6xl px-6 py-10 sm:px-8">
        <RevealStagger className="grid grid-cols-2 gap-4 rounded-3xl border border-white/10 bg-white/[0.02] p-6 sm:grid-cols-4 sm:p-8">
          {METRICS.map((m) => (
            <RevealItem key={m.label}>
              <p className="font-display text-2xl font-bold text-white sm:text-3xl">{m.value}</p>
              <p className="mt-1 text-xs text-white/45">{m.label}</p>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Meet the agents */}
      <section className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-violet-300/70">The roster</span>
          <h2 className="font-display mt-4 max-w-xl text-[clamp(1.8rem,4vw,2.8rem)] font-semibold text-white">
            Specialist agents, not one giant generalist.
          </h2>
        </Reveal>

        <RevealStagger className="mt-14 grid gap-5 sm:grid-cols-2">
          {AGENTS.map((a) => (
            <RevealItem key={a.name}>
              <div className="card-glass flex h-full items-start gap-4 rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-2xl">
                  {a.emoji}
                </span>
                <div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="font-display text-lg font-semibold text-white">{a.name}</h3>
                    <span className="text-xs text-white/40">{a.role}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/55">{a.body}</p>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Dashboard deep dive */}
      <section className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <Reveal className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">Analytics dashboard</span>
            <h2 className="font-display mt-4 text-[clamp(1.6rem,3.5vw,2.4rem)] font-semibold leading-tight text-white">
              The command center for your AI workforce.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              The dashboard isn't a vanity metrics page — it's the reason teams trust agents with
              real work. Every run, cost, and decision is one click away.
            </p>
            <div className="mt-6 space-y-4">
              {DASHBOARD_FEATURES.map((d) => (
                <div key={d.title} className="border-l-2 border-cyan-400/40 pl-4">
                  <p className="text-sm font-semibold text-white">{d.title}</p>
                  <p className="mt-1 text-sm text-white/50">{d.body}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-[2rem] border border-white/10">
            <img src="/images/platform-overview.jpg" alt="Dashboard interface detail" className="w-full object-cover" />
          </div>
        </Reveal>
      </section>

      {/* CTA */}
      <section className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <Reveal className="flex flex-col items-center gap-6 rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-500/15 to-violet-600/10 px-8 py-16 text-center">
          <h2 className="font-display max-w-lg text-[clamp(1.6rem,3.5vw,2.4rem)] font-semibold text-white">
            Ready to put agents to work on your backlog?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <TransitionLink
              href="/waitlist"
              label="Waitlist"
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
            >
              Join the waitlist
            </TransitionLink>
            <TransitionLink
              href="/pricing"
              label="Pricing"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white hover:border-white/50"
            >
              See pricing
            </TransitionLink>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
