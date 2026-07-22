import Hero from "@/components/sections/Hero";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { TransitionLink } from "@/components/PageTransition";

const LOGOS = ["Vertex", "Lumio", "Northwind", "Halcyon", "Fabrik", "Odessa", "Kite", "Marrow"];

const FEATURES = [
  {
    title: "Goal-first, not prompt-first",
    body: "Describe the outcome in plain English. Nexara breaks it into an executable plan — no prompt engineering degree required.",
    icon: "🎯",
  },
  {
    title: "Real tools, real actions",
    body: "Agents don't just chat — they browse, write, send, update spreadsheets, and call your APIs to actually finish the job.",
    icon: "⚡",
  },
  {
    title: "Full visibility, always",
    body: "Every decision and action is logged to a live dashboard, so autonomy never means losing control.",
    icon: "👁",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Describe the goal",
    body: "\"Summarize weekly support tickets and draft replies\" — just say it like you'd say it to a teammate.",
  },
  {
    n: "02",
    title: "Agents assemble a plan",
    body: "Nexara routes the job to the right specialized agents and tools, and shows you the plan before it runs.",
  },
  {
    n: "03",
    title: "Watch it execute live",
    body: "Track every step in real time — pause, redirect, or approve sensitive actions as they happen.",
  },
  {
    n: "04",
    title: "Get results, not logs",
    body: "Receive a clean summary and outcome, with full run history available whenever you need it.",
  },
];

export default function HomePage() {
  return (
    <main className="relative">
      <Hero />

      {/* Marquee */}
      <section className="relative border-y border-white/5 bg-[#08080f] py-6">
        <p className="mb-4 text-center text-[11px] uppercase tracking-[0.3em] text-white/30">
          Built by people from
        </p>
        <div className="no-scrollbar overflow-hidden">
          <div className="flex w-max animate-marquee gap-16">
            {[...LOGOS, ...LOGOS].map((logo, i) => (
              <span key={i} className="font-display text-xl font-semibold text-white/25">
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* What is Nexara */}
      <section className="relative mx-auto max-w-6xl px-6 py-28 sm:px-8">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">What it does</span>
          <h2 className="font-display mt-4 max-w-2xl text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-tight text-white">
            An operating system for AI agents that actually finish what they start.
          </h2>
          <p className="mt-4 max-w-xl text-white/55">
            Most AI tools stop at generating text. Nexara goes further — it plans, executes across
            your real tools, and proves what happened with receipts.
          </p>
        </Reveal>

        <RevealStagger className="mt-14 grid gap-5 md:grid-cols-3">
          {FEATURES.map((f) => (
            <RevealItem key={f.title}>
              <div className="card-glass group h-full rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
                <span className="text-3xl">{f.icon}</span>
                <h3 className="font-display mt-5 text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/55">{f.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Fresh off the agents teaser -> /agents */}
      <section className="relative mx-auto max-w-6xl px-6 pb-8 sm:px-8">
        <Reveal>
          <TransitionLink
            href="/agents"
            label="Loading agent analytics"
            className="group relative block overflow-hidden rounded-[2rem] border border-white/10"
          >
            <div className="absolute inset-0">
              <img
                src="/images/agents-workflow.jpg"
                alt="AI agents workflow network"
                className="h-full w-full scale-105 object-cover opacity-60 transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#06060a] via-[#06060a]/70 to-transparent" />
            </div>
            <div className="relative z-10 flex flex-col justify-between gap-10 p-8 sm:p-14 md:flex-row md:items-end">
              <div className="max-w-lg">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white">
                  🔥 Fresh off the agents
                </span>
                <h3 className="font-display mt-5 text-[clamp(1.6rem,3.5vw,2.6rem)] font-semibold leading-tight text-white">
                  Meet the agents doing the work — and the dashboard watching them do it.
                </h3>
                <p className="mt-3 text-sm text-white/60">
                  See how specialized agents collaborate, and how every run rolls up into a
                  real-time analytics dashboard built for trust.
                </p>
              </div>
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform group-hover:scale-110 group-hover:rotate-45">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </TransitionLink>
        </Reveal>
      </section>

      {/* How it works */}
      <section className="relative mx-auto max-w-6xl px-6 py-28 sm:px-8">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-fuchsia-300/70">How it works</span>
          <h2 className="font-display mt-4 max-w-xl text-[clamp(1.8rem,4vw,3rem)] font-semibold text-white">
            From idea to done, in four steps.
          </h2>
        </Reveal>

        <div className="relative mt-16 grid gap-8 md:grid-cols-4">
          <div className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1}>
              <div className="relative">
                <span className="font-display text-4xl font-bold text-white/10">{s.n}</span>
                <h3 className="font-display mt-3 text-base font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/50">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Analytics teaser */}
      <section className="relative mx-auto max-w-6xl px-6 py-8 sm:px-8">
        <Reveal className="grid items-center gap-10 rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[0.04] to-transparent p-8 sm:p-12 md:grid-cols-2">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-emerald-300/70">Analytics dashboard</span>
            <h2 className="font-display mt-4 text-[clamp(1.6rem,3.5vw,2.4rem)] font-semibold leading-tight text-white">
              Every agent, every run, one live command center.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              Track completion rate, cost per task, and time saved as it happens. Drill into any
              agent to see exactly what it did, which tools it touched, and why.
            </p>
            <TransitionLink
              href="/agents"
              label="Loading agent analytics"
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:border-white/50"
            >
              Explore the dashboard
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </TransitionLink>
          </div>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
            <img src="/images/analytics-dashboard.jpg" alt="Analytics dashboard preview" className="w-full object-cover" />
          </div>
        </Reveal>
      </section>

      {/* Pricing teaser */}
      <section className="relative mx-auto max-w-6xl px-6 py-28 sm:px-8">
        <Reveal className="text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">Simple pricing</span>
          <h2 className="font-display mx-auto mt-4 max-w-lg text-[clamp(1.8rem,4vw,3rem)] font-semibold text-white">
            Start free. Scale when it's earning its keep.
          </h2>
        </Reveal>

        <RevealStagger className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            { name: "Starter", price: "$0", desc: "1 agent, 500 tasks/mo, community support." },
            { name: "Pro", price: "$49", desc: "Unlimited agents, full analytics, integrations.", highlight: true },
            { name: "Enterprise", price: "Custom", desc: "SSO, dedicated infra, priority support." },
          ].map((p) => (
            <RevealItem key={p.name}>
              <div
                className={`h-full rounded-3xl p-8 ${
                  p.highlight
                    ? "card-glass border-violet-400/40 shadow-[0_20px_60px_rgba(139,92,246,0.25)]"
                    : "card-glass"
                }`}
              >
                <p className="font-display text-sm font-semibold text-white/70">{p.name}</p>
                <p className="font-display mt-3 text-4xl font-bold text-white">
                  {p.price}
                  {p.price !== "Custom" && <span className="text-base font-normal text-white/40">/mo</span>}
                </p>
                <p className="mt-3 text-sm text-white/50">{p.desc}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>

        <div className="mt-10 text-center">
          <TransitionLink
            href="/pricing"
            label="Pricing"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            See full pricing & benefits
          </TransitionLink>
        </div>
      </section>

      {/* AI helper teaser */}
      <section className="relative mx-auto max-w-6xl px-6 pb-28 sm:px-8">
        <Reveal className="card-glass flex flex-col items-center gap-6 rounded-[2rem] p-10 text-center sm:p-16">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-cyan-400">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L14.2 8.6L21 10.8L14.2 13L12 19.6L9.8 13L3 10.8L9.8 8.6L12 2Z" fill="white" />
            </svg>
          </span>
          <h2 className="font-display max-w-lg text-[clamp(1.6rem,3.5vw,2.2rem)] font-semibold text-white">
            Not sure where to start? Just ask.
          </h2>
          <p className="max-w-md text-sm text-white/55">
            Nex, our AI guide, is in the corner of every page — ask it about agents, pricing, or
            how Nexara fits your workflow, in plain language.
          </p>
          <span className="text-xs uppercase tracking-[0.3em] text-white/30">
            Look for the sparkle button, bottom right ↘
          </span>
        </Reveal>
      </section>

      {/* Final CTA */}
      <section className="relative mx-auto max-w-6xl px-6 pb-28 sm:px-8">
        <Reveal className="relative overflow-hidden rounded-[2rem] border border-white/10 px-8 py-16 text-center sm:px-16">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-violet-600/20 via-transparent to-cyan-500/20" />
          <h2 className="font-display mx-auto max-w-xl text-[clamp(1.8rem,4vw,3rem)] font-semibold text-white">
            Your first agent is 30 seconds away.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-white/55">
            Join the waitlist and be first in line when your cohort opens.
          </p>
          <TransitionLink
            href="/waitlist"
            label="Waitlist"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Join the waitlist
          </TransitionLink>
        </Reveal>
      </section>
    </main>
  );
}
