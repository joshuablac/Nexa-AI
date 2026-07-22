import type { Metadata } from "next";
import { Reveal, RevealStagger, RevealItem } from "@/components/Reveal";
import { TransitionLink } from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Platform — Nexara",
  description: "How Nexara's AI agent platform plans, executes, and reports on real work.",
};

const CAPABILITIES = [
  {
    icon: "🧭",
    title: "Goal parsing",
    body: "Type your goal like you'd explain it to a new hire. Nexara's planner turns it into a concrete, step-by-step task graph.",
  },
  {
    icon: "🧩",
    title: "Specialist agents",
    body: "Research, writing, data, ops, and support agents each bring their own tools and guardrails — routed automatically to the right job.",
  },
  {
    icon: "🔌",
    title: "Tool + API access",
    body: "Agents act through the same tools your team uses — browsers, spreadsheets, inboxes, CRMs, and your own internal APIs.",
  },
  {
    icon: "🛡",
    title: "Guardrails & approvals",
    body: "Set spend limits, require human approval on sensitive steps, and sandbox anything agents touch.",
  },
  {
    icon: "📊",
    title: "Live analytics",
    body: "Every plan, action, and outcome streams into a real-time dashboard — nothing happens in a black box.",
  },
  {
    icon: "🔁",
    title: "Memory & learning",
    body: "Agents remember context across runs, so repeat jobs get faster and more accurate over time.",
  },
];

const USE_CASES = [
  { title: "Customer support triage", body: "Categorize, prioritize, and draft replies to incoming tickets before a human ever opens the queue." },
  { title: "Market & competitor research", body: "Scan the web, summarize findings, and keep a living doc updated automatically." },
  { title: "Sales ops cleanup", body: "Deduplicate CRM records, enrich leads, and flag stalled deals for follow-up." },
  { title: "Weekly reporting", body: "Pull metrics from five different tools into one clean summary, every Monday, without asking." },
];

export default function PlatformPage() {
  return (
    <main className="relative pt-32">
      {/* Hero */}
      <section className="relative mx-auto max-w-6xl px-6 pb-20 sm:px-8">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-violet-300/70">The platform</span>
          <h1 className="font-display mt-4 max-w-3xl text-[clamp(2.2rem,5.5vw,4rem)] font-semibold leading-tight text-white">
            One platform to plan, run, and prove AI work.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-white/55">
            Nexara sits between "I need this done" and "it's done" — orchestrating agents, tools,
            and approvals so autonomous work is actually trustworthy.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-14 overflow-hidden rounded-[2rem] border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.5)]">
          <img src="/images/platform-overview.jpg" alt="Nexara platform overview dashboard" className="w-full object-cover" />
        </Reveal>
      </section>

      {/* Capabilities */}
      <section className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-cyan-300/70">What's inside</span>
          <h2 className="font-display mt-4 max-w-xl text-[clamp(1.8rem,4vw,2.8rem)] font-semibold text-white">
            Six systems working together behind one simple interface.
          </h2>
        </Reveal>

        <RevealStagger className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CAPABILITIES.map((c) => (
            <RevealItem key={c.title}>
              <div className="card-glass h-full rounded-3xl p-7 transition-transform duration-300 hover:-translate-y-1.5">
                <span className="text-3xl">{c.icon}</span>
                <h3 className="font-display mt-5 text-lg font-semibold text-white">{c.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/55">{c.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Visual explainer with image */}
      <section className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <Reveal className="grid items-center gap-12 md:grid-cols-2">
          <div className="order-2 overflow-hidden rounded-[2rem] border border-white/10 md:order-1">
            <img src="/images/agents-workflow.jpg" alt="Agents collaborating in a network" className="w-full object-cover" />
          </div>
          <div className="order-1 md:order-2">
            <span className="text-xs uppercase tracking-[0.3em] text-fuchsia-300/70">Multi-agent collaboration</span>
            <h2 className="font-display mt-4 text-[clamp(1.6rem,3.5vw,2.4rem)] font-semibold leading-tight text-white">
              Agents that hand off work to each other, like a real team.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-white/55">
              A research agent gathers context, hands it to a writing agent, which routes final
              approval to an ops agent — all orchestrated automatically, with the full chain
              visible in your dashboard.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/70">
              {["Automatic task routing between specialist agents", "Shared memory so context never gets lost", "Human-in-the-loop checkpoints wherever you want them"].map((li) => (
                <li key={li} className="flex items-start gap-2.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-400" />
                  {li}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      {/* Use cases */}
      <section className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-emerald-300/70">Built for real work</span>
          <h2 className="font-display mt-4 max-w-xl text-[clamp(1.8rem,4vw,2.8rem)] font-semibold text-white">
            A few things teams launch in their first week.
          </h2>
        </Reveal>

        <RevealStagger className="mt-12 grid gap-4 sm:grid-cols-2">
          {USE_CASES.map((u) => (
            <RevealItem key={u.title}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition-colors hover:bg-white/[0.05]">
                <h3 className="font-display text-base font-semibold text-white">{u.title}</h3>
                <p className="mt-2 text-sm text-white/50">{u.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* CTA to agents page */}
      <section className="relative mx-auto max-w-6xl px-6 py-20 sm:px-8">
        <Reveal className="flex flex-col items-center gap-6 rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-600/15 to-cyan-500/10 px-8 py-16 text-center">
          <h2 className="font-display max-w-lg text-[clamp(1.6rem,3.5vw,2.4rem)] font-semibold text-white">
            Curious what the agents look like in action?
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            <TransitionLink
              href="/agents"
              label="Loading agent analytics"
              className="rounded-full bg-white px-7 py-3 text-sm font-semibold text-black transition-transform hover:scale-105"
            >
              Explore agents & analytics
            </TransitionLink>
            <TransitionLink
              href="/waitlist"
              label="Waitlist"
              className="rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-white hover:border-white/50"
            >
              Join the waitlist
            </TransitionLink>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
