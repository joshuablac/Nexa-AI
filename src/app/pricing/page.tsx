import type { Metadata } from 'next';
import { Reveal, RevealStagger, RevealItem } from '@/components/Reveal';
import { TransitionLink } from '@/components/PageTransition';

export const metadata: Metadata = {
  title: 'Pricing — Nexara',
  description:
    'Simple pricing for autonomous AI agents — start free, scale as agents earn their keep.',
};

const PLANS = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    tagline: 'Try your first agent risk-free.',
    features: [
      '1 active agent',
      '500 tasks / month',
      'Core integrations (Slack, Sheets, Gmail)',
      '7-day run history',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    price: '$49',
    period: 'per workspace / mo',
    tagline: 'For teams putting agents on real workflows.',
    highlight: true,
    features: [
      'Unlimited agents',
      '20,000 tasks / month',
      'Full analytics dashboard',
      'All 40+ integrations + public API',
      '90-day run history & audit export',
      'Priority chat support',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'annual contract',
    tagline: 'For orgs that need control at scale.',
    features: [
      'Unlimited everything',
      'SSO / SCIM & role-based access',
      'Dedicated infrastructure & SLA',
      'Custom data retention & compliance review',
      'Solutions engineer on speed-dial',
    ],
  },
];

const BENEFITS = [
  {
    icon: '⏱',
    title: 'Get hours back weekly',
    body: 'Teams report reclaiming 8–12 hours per person per week within the first month.',
  },
  {
    icon: '💸',
    title: 'Fraction of headcount cost',
    body: 'Run high-volume repetitive work for cents per task instead of hiring for it.',
  },
  {
    icon: '📈',
    title: 'Scales with demand',
    body: 'Spin up more agent capacity instantly instead of waiting on a hiring cycle.',
  },
  {
    icon: '🔍',
    title: 'Full transparency',
    body: 'Every action is logged, explainable, and reviewable — nothing operates as a black box.',
  },
  {
    icon: '🧠',
    title: 'Gets smarter over time',
    body: 'Shared memory means repeat workflows get faster and more accurate the more you run them.',
  },
  {
    icon: '🔌',
    title: 'Fits your stack',
    body: 'Connects to the tools you already use instead of forcing a migration.',
  },
];

const FAQ = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes — upgrade, downgrade, or cancel anytime. Changes apply on your next billing cycle.',
  },
  {
    q: 'What counts as a task?',
    a: 'One completed unit of agent work — like a drafted reply, a research summary, or a record update.',
  },
  {
    q: 'Is there a free trial on Pro?',
    a: 'Yes, every workspace gets a 14-day Pro trial, no card required.',
  },
  {
    q: 'Do unused tasks roll over?',
    a: 'Up to 20% of unused monthly tasks roll over to the next month on Pro and Enterprise.',
  },
];

export default function PricingPage() {
  return (
    <main className='relative pt-32'>
      <section className='relative mx-auto max-w-4xl px-6 pb-16 text-center sm:px-8'>
        <Reveal>
          <span className='text-xs uppercase tracking-[0.3em] text-violet-300/70'>
            Pricing
          </span>
          <h1 className='font-display mx-auto mt-4 max-w-2xl text-[clamp(2.2rem,5.5vw,3.6rem)] font-semibold leading-tight text-white'>
            Pay for outcomes, not seats.
          </h1>
          <p className='mx-auto mt-5 max-w-lg text-lg text-white/55'>
            Start free with one agent. Upgrade only once Nexara is already
            saving you real time.
          </p>
        </Reveal>
      </section>

      {/* Plans */}
      <section className='relative mx-auto max-w-6xl px-6 pb-24 sm:px-8'>
        <RevealStagger className='grid gap-6 lg:grid-cols-3'>
          {PLANS.map((p) => (
            <RevealItem key={p.name}>
              <div
                className={`relative flex h-full flex-col rounded-3xl p-8 ${
                  p.highlight
                    ? 'card-glass border-violet-400/50 shadow-[0_30px_80px_rgba(139,92,246,0.3)]'
                    : 'card-glass'
                }`}
              >
                {p.highlight && (
                  <span className='absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-1 text-[11px] font-bold uppercase tracking-wider text-black'>
                    Most popular
                  </span>
                )}
                <p className='font-display text-sm font-semibold text-white/70'>
                  {p.name}
                </p>
                <div className='mt-3 flex items-baseline gap-2'>
                  <p className='font-display text-4xl font-bold text-white'>
                    {p.price}
                  </p>
                </div>
                <p className='mt-1 text-xs uppercase tracking-wide text-white/35'>
                  {p.period}
                </p>
                <p className='mt-4 text-sm text-white/55'>{p.tagline}</p>

                <ul className='mt-6 flex-1 space-y-3 text-sm text-white/75'>
                  {p.features.map((f) => (
                    <li key={f} className='flex items-start gap-2.5'>
                      <svg
                        width='16'
                        height='16'
                        viewBox='0 0 24 24'
                        fill='none'
                        className='mt-0.5 shrink-0 text-emerald-400'
                      >
                        <path
                          d='M20 6L9 17L4 12'
                          stroke='currentColor'
                          strokeWidth='2.5'
                          strokeLinecap='round'
                          strokeLinejoin='round'
                        />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>

                <TransitionLink
                  href='/waitlist'
                  label='Waitlist'
                  className={`mt-8 block rounded-full px-6 py-3 text-center text-sm font-semibold transition-transform hover:scale-105 ${
                    p.highlight
                      ? 'bg-white text-black'
                      : 'border border-white/20 text-white hover:border-white/50'
                  }`}
                >
                  {p.name === 'Enterprise'
                    ? 'Talk to sales'
                    : 'Join the waitlist'}
                </TransitionLink>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Benefits */}
      <section className='relative mx-auto max-w-6xl px-6 py-20 sm:px-8'>
        <Reveal className='text-center'>
          <span className='text-xs uppercase tracking-[0.3em] text-emerald-300/70'>
            Why teams switch
          </span>
          <h2 className='font-display mx-auto mt-4 max-w-lg text-[clamp(1.8rem,4vw,2.8rem)] font-semibold text-white'>
            The benefits show up in the first week.
          </h2>
        </Reveal>

        <RevealStagger className='mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
          {BENEFITS.map((b) => (
            <RevealItem key={b.title}>
              <div className='h-full rounded-3xl border border-white/10 bg-white/[0.02] p-7 transition-colors hover:bg-white/[0.05]'>
                <span className='text-2xl'>{b.icon}</span>
                <h3 className='font-display mt-4 text-base font-semibold text-white'>
                  {b.title}
                </h3>
                <p className='mt-2 text-sm text-white/50'>{b.body}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Pricing visual banner */}
      <section className='relative mx-auto max-w-6xl px-6 py-8 sm:px-8'>
        <Reveal className='relative overflow-hidden rounded-[2rem] border-2 border-cyan-400/50 shadow-[0_0_30px_rgba(34,211,238,0.5),0_0_60px_rgba(139,92,246,0.3)]'>
          <div className='relative h-56 w-full sm:h-72 overflow-hidden'>
            <img
              src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=400&fit=crop'
              alt='Modern tech workspace'
              className='h-full w-full object-cover'
            />
            {/* Neon overlay effect */}
            <div className='absolute inset-0 bg-gradient-to-t from-cyan-500/20 via-transparent to-violet-500/20 mix-blend-overlay'></div>
            <div className='absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-violet-600/10 mix-blend-screen'></div>
          </div>
          <div className='absolute inset-0 flex items-center justify-center bg-gradient-to-b from-black/30 via-black/50 to-black/40 text-center backdrop-blur-sm'>
            <p className='font-display max-w-md px-6 text-lg font-semibold text-white sm:text-2xl drop-shadow-lg'>
              No lock-in. No per-seat tax. Just agents that pay for themselves.
            </p>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className='relative mx-auto max-w-3xl px-6 py-24 sm:px-8'>
        <Reveal className='text-center'>
          <h2 className='font-display text-[clamp(1.6rem,3.5vw,2.4rem)] font-semibold text-white'>
            Common questions
          </h2>
        </Reveal>
        <div className='mt-10 space-y-4'>
          {FAQ.map((f, i) => (
            <Reveal
              key={f.q}
              delay={i * 0.05}
              className='rounded-2xl border border-white/10 bg-white/[0.02] p-6'
            >
              <p className='font-display text-sm font-semibold text-white'>
                {f.q}
              </p>
              <p className='mt-2 text-sm text-white/50'>{f.a}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className='relative mx-auto max-w-6xl px-6 pb-24 sm:px-8'>
        <Reveal className='flex flex-col items-center gap-6 rounded-[2rem] border border-white/10 bg-gradient-to-br from-violet-600/15 to-cyan-500/10 px-8 py-16 text-center'>
          <h2 className='font-display max-w-lg text-[clamp(1.6rem,3.5vw,2.4rem)] font-semibold text-white'>
            Lock in early-access pricing before public launch.
          </h2>
          <TransitionLink
            href='/waitlist'
            label='Waitlist'
            className='rounded-full bg-white px-8 py-3.5 text-sm font-semibold text-black transition-transform hover:scale-105'
          >
            Join the waitlist
          </TransitionLink>
        </Reveal>
      </section>
    </main>
  );
}
