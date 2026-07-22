import { db } from "@/db";
import { assistantMessages } from "@/db/schema";
import { NextRequest } from "next/server";

export const dynamic = "force-dynamic";

type Rule = {
  test: RegExp;
  reply: string;
};

const RULES: Rule[] = [
  {
    test: /price|pricing|cost|much|plan|tier|subscription/i,
    reply:
      "Nexara has 3 plans: Starter is free for 1 agent and 500 tasks/mo. Pro is $49/mo per workspace with unlimited agents, analytics, and integrations. Enterprise is custom-priced with SSO, dedicated infra, and priority support. Check the full breakdown on the Pricing page — I can take you there.",
  },
  {
    test: /agent|what.*(do|does|is nexara)|explain|about/i,
    reply:
      "Nexara lets you spin up autonomous AI agents that plan, execute, and report on real work — research, support tickets, data cleanup, outreach, ops — without you micromanaging every step. You describe the goal, the agent breaks it into tasks, uses tools/integrations to act, and hands you a clean summary. Think of it as hiring a tireless digital teammate.",
  },
  {
    test: /dashboard|analytics|metric|monitor|track|report/i,
    reply:
      "Every agent reports into a live analytics dashboard: tasks completed, time saved, cost per task, success rate, and anomaly alerts — all in real time. You can drill into any agent's run history to see exactly what it did and why. It's the control tower for your whole AI workforce.",
  },
  {
    test: /secur|privacy|data|encrypt|compliant|gdpr|soc/i,
    reply:
      "Security is core: data is encrypted in transit and at rest, agents run in isolated sandboxes, and you control exactly which tools/data sources each agent can touch. Enterprise plans add SSO, audit logs, and custom data retention policies.",
  },
  {
    test: /integrat|connect|slack|notion|zapier|api|tool/i,
    reply:
      "Nexara connects to the tools you already use — Slack, Notion, Gmail, Google Sheets, HubSpot, GitHub, and a growing list of 40+ integrations, plus a public API and webhooks so agents can plug into your own systems.",
  },
  {
    test: /wait ?list|sign ?up|early access|join|beta/i,
    reply:
      "Getting early access takes 30 seconds — head to the Waitlist page, drop your email and a bit about your use case, and we'll fast-track you when your cohort opens. Want me to take you there?",
  },
  {
    test: /how.*(work|start|use)|onboard|setup/i,
    reply:
      "Getting started is 3 steps: 1) Describe the outcome you want in plain English. 2) Nexara assembles the right agent(s) and tool access for the job. 3) Review the plan, hit launch, and watch progress live on the dashboard. Most teams ship their first working agent in under 10 minutes.",
  },
  {
    test: /human|replace|job|team/i,
    reply:
      "Nexara agents handle the repetitive, high-volume work so your team can focus on judgment calls, strategy, and relationships. Think 'autopilot for busywork', not a replacement for your people.",
  },
  {
    test: /hi|hello|hey|sup|yo\b/i,
    reply:
      "Hey there! I'm Nex, Nexara's AI guide. Ask me about agents, pricing, security, or how to get started — or just tell me what you're trying to automate and I'll point you in the right direction.",
  },
];

const FALLBACKS = [
  "Great question. Nexara is an AI agent platform — think autonomous teammates that plan and execute real work, with a live analytics dashboard so you always see what's happening. Want details on agents, pricing, or getting started?",
  "I might not have nailed that one, but here's the short version: Nexara turns a plain-English goal into a working AI agent with tools, memory, and a real-time dashboard. Try asking about 'pricing', 'agents', or 'security'.",
];

function reply(message: string): string {
  for (const rule of RULES) {
    if (rule.test.test(message)) return rule.reply;
  }
  return FALLBACKS[Math.floor(Math.random() * FALLBACKS.length)];
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = String(body?.message ?? "").slice(0, 800);
    const sessionId = String(body?.sessionId ?? "anonymous").slice(0, 120);

    if (!message.trim()) {
      return Response.json({ reply: "Type a question and I'll do my best to help!" });
    }

    const answer = reply(message);

    db.insert(assistantMessages)
      .values([
        { sessionId, role: "user", content: message },
        { sessionId, role: "assistant", content: answer },
      ])
      .catch(() => {});

    return Response.json({ reply: answer });
  } catch {
    return Response.json(
      { reply: "Something went sideways on my end — mind trying again?" },
      { status: 200 }
    );
  }
}
