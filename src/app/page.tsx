import { DemoTriage } from "@/components/demo-triage";
import { LeadCapture } from "@/components/lead-capture";

const proofBar = [
  "Built for indie SaaS",
  "Response quality > chatbot scripts",
  "$299/mo paid pilot open now",
  "Works with your existing inbox",
];

const featureBlocks = [
  {
    title: "Inbox autopilot with guardrails",
    description:
      "Every inbound ticket gets categorized, prioritized, and assigned an SLA target immediately.",
  },
  {
    title: "Replies that sound like your team",
    description:
      "Draft responses use account context and intent, so customers get clear answers instead of canned fluff.",
  },
  {
    title: "Escalation when risk is real",
    description:
      "Billing disputes, lockouts, and production blockers get fast escalation paths before churn damage sets in.",
  },
];

const workflow = [
  {
    step: "01",
    title: "Ingest",
    description: "Tickets from email/chat flow into a single queue with customer context.",
  },
  {
    step: "02",
    title: "Triage",
    description:
      "Attentive tags intent, sets urgency, and prepares concrete next actions + draft response.",
  },
  {
    step: "03",
    title: "Resolve",
    description:
      "Low-risk tickets can auto-send. Sensitive ones stay in review mode with one-click approval.",
  },
];

const outcomes = [
  { label: "First response target", value: "< 5 min" },
  { label: "Missed urgent tickets", value: "0" },
  { label: "Founder context switches", value: "↓" },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-56 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-sky-500/25 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-violet-500/15 blur-3xl" />
      </div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 pb-20 pt-8 md:px-10">
        <header className="flex items-center justify-between rounded-full border border-white/15 bg-white/5 px-5 py-3 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="h-2.5 w-2.5 rounded-full bg-sky-400" />
            <p className="font-[family-name:var(--font-outfit)] text-sm tracking-wide text-sky-100">
              ATTENTIVE SUPPORT
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="/operator"
              className="rounded-full border border-white/25 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Operator console
            </a>
            <a
              href="#pilot"
              className="rounded-full bg-sky-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-sky-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
            >
              Join pilot
            </a>
          </div>
        </header>

        <section className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="inline-flex rounded-full border border-sky-300/30 bg-sky-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-sky-200">
              AI teammate for customer support
            </p>

            <h1 className="mt-6 max-w-3xl font-[family-name:var(--font-outfit)] text-4xl leading-tight text-white md:text-6xl">
              Support that feels like your best operator, not a scripted bot.
            </h1>

            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">
              Attentive triages every inbound ticket, writes high-quality responses,
              and escalates risk fast — so founders stop losing users to slow,
              inconsistent support.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#demo"
                className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-200"
              >
                See live triage
              </a>
              <a
                href="#pilot"
                className="rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Reserve pilot seat
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-slate-900/70 p-5 shadow-2xl shadow-sky-900/30 backdrop-blur">
            <div className="rounded-2xl border border-white/10 bg-slate-900 p-4">
              <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Product snapshot</p>

              <div className="mt-4 space-y-3">
                <InboxRow customer="Northline" issue="Double charge on invoice 9421" priority="P1" />
                <InboxRow customer="Framebase" issue="Can’t log in after SSO update" priority="P0" />
                <InboxRow customer="Portico" issue="How to export monthly report" priority="P3" />
              </div>

              <div className="mt-4 rounded-xl border border-sky-400/20 bg-sky-500/10 p-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-200">
                  Auto-generated next move
                </p>
                <p className="mt-2 text-sm text-sky-100">
                  “Escalate SSO lockout to on-call, send recovery steps, and promise
                  next update in 1 hour.”
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {proofBar.map((item) => (
            <div key={item} className="rounded-xl bg-white/5 px-3 py-2 text-sm text-slate-200">
              {item}
            </div>
          ))}
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          {featureBlocks.map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur"
            >
              <div className="h-9 w-9 rounded-lg bg-sky-400/15 ring-1 ring-sky-300/30" />
              <h2 className="mt-4 font-[family-name:var(--font-outfit)] text-xl text-white">
                {feature.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{feature.description}</p>
            </article>
          ))}
        </section>

        <section className="grid gap-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-rose-300/20 bg-rose-500/10 p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-rose-200">Without attentive</p>
            <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-2xl text-white">
              14 unread tickets. 17-hour lag. Founder firefighting at midnight.
            </h3>
          </div>
          <div className="rounded-2xl border border-emerald-300/20 bg-emerald-500/10 p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-emerald-200">With attentive</p>
            <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-2xl text-white">
              SLA-driven queue, instant first reply, and no urgent ticket misses.
            </h3>
          </div>
        </section>

        <section id="demo" className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
          <DemoTriage />

          <aside className="rounded-2xl border border-white/10 bg-white/5 p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-slate-400">How to read the demo</p>
            <ul className="mt-4 space-y-4 text-sm text-slate-200">
              <li>
                <span className="font-semibold text-white">Priority</span> decides escalation speed.
              </li>
              <li>
                <span className="font-semibold text-white">SLA target</span> prevents tickets from rotting.
              </li>
              <li>
                <span className="font-semibold text-white">Draft reply</span> keeps tone clear and human.
              </li>
            </ul>

            <div className="mt-6 grid gap-3">
              {outcomes.map((outcome) => (
                <div key={outcome.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-xs uppercase tracking-wide text-slate-400">{outcome.label}</p>
                  <p className="mt-1 text-lg font-semibold text-white">{outcome.value}</p>
                </div>
              ))}
            </div>
          </aside>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-7 md:p-10">
          <p className="text-xs uppercase tracking-[0.16em] text-slate-400">Workflow</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {workflow.map((item) => (
              <article key={item.step} className="rounded-2xl border border-white/10 bg-slate-900/50 p-4">
                <p className="text-xs font-semibold text-sky-300">STEP {item.step}</p>
                <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-2xl text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-sky-300/20 bg-sky-500/10 p-7 md:p-10">
          <p className="text-xs uppercase tracking-[0.16em] text-sky-200">Pilot pricing</p>
          <div className="mt-4 grid gap-4 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <h3 className="font-[family-name:var(--font-outfit)] text-3xl text-white">
                $299/mo for 3 months, then standard plan.
              </h3>
              <p className="mt-3 text-sm text-slate-200">
                Includes setup, inbox triage rules, escalation mapping, and weekly iteration.
                Cancel anytime during pilot if no measurable response-time improvement.
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-slate-900/50 p-4 text-sm text-slate-200">
              <p>• 14-day implementation sprint</p>
              <p>• Priority bug + billing triage templates</p>
              <p>• Founder dashboard + action queue</p>
              <p className="mt-3 font-semibold text-white">Limited to 10 teams</p>
            </div>
          </div>
        </section>

        <section id="pilot" className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-sky-300">Pilot rollout</p>
            <h2 className="mt-3 max-w-xl font-[family-name:var(--font-outfit)] text-4xl text-white">
              10 paid pilot seats at $299/month.
            </h2>
            <p className="mt-4 max-w-xl text-slate-300">
              You get direct integration support, weekly shipping cadence, and priority
              roadmap input. Once payment is complete, fill the onboarding intake so we can
              ship your kickoff checklist in 1 business day. KPI stays the same: faster
              high-quality responses without adding headcount.
            </p>
          </div>

          <LeadCapture />
        </section>
      </main>
    </div>
  );
}

function InboxRow({
  customer,
  issue,
  priority,
}: {
  customer: string;
  issue: string;
  priority: "P0" | "P1" | "P3";
}) {
  const priorityTone =
    priority === "P0"
      ? "bg-rose-500/20 text-rose-200"
      : priority === "P1"
        ? "bg-amber-500/20 text-amber-200"
        : "bg-slate-700 text-slate-200";

  return (
    <div className="flex items-start justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2">
      <div>
        <p className="text-sm font-semibold text-white">{customer}</p>
        <p className="text-xs text-slate-300">{issue}</p>
      </div>
      <span className={`rounded-md px-2 py-1 text-xs font-semibold ${priorityTone}`}>
        {priority}
      </span>
    </div>
  );
}
